import { useState, useEffect } from 'react'
import { getMessages, createMessage, Message } from '../api'

export function useMessages() {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchMessages = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await getMessages()
      setMessages(data)
    } catch (e) {
      setError('Failed to fetch messages')
    } finally {
      setLoading(false)
    }
  }

  const addMessage = async (message?: string) => {
    try {
      const created = await createMessage(message)
      await fetchMessages()
      return created
    } catch (e) {
      setError('Failed to create message')
      throw e
    }
  }

  useEffect(() => {
    fetchMessages()
  }, [])

  return { messages, loading, error, refetch: fetchMessages, addMessage }
}
