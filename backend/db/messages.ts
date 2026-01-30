import { pool } from './connection.js'
import { ResultSetHeader } from 'mysql2'

export interface Message {
  id: number
  message: string
  created_at: Date
}

export async function getAllMessages(): Promise<Message[]> {
  const [rows] = await pool.query('SELECT * FROM docker_test_table ORDER BY created_at DESC')
  return rows as Message[]
}

export async function getLatestMessage(): Promise<Message | null> {
  const [rows] = await pool.query('SELECT * FROM docker_test_table ORDER BY created_at DESC LIMIT 1')
  const messages = rows as Message[]
  return messages[0] || null
}

export async function createMessage(message: string = 'Default message'): Promise<{ id: number; message: string }> {
  const [result] = await pool.query<ResultSetHeader>(
    'INSERT INTO docker_test_table (message) VALUES (?)',
    [message]
  )
  return { id: result.insertId, message }
}
