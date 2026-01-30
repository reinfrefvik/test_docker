import { createMessage, getLatestMessage } from './messages.js'
import { pool } from './connection.js'

const command = process.argv[2]
const arg = process.argv[3]

async function main() {
  switch (command) {
    case 'create':
      const created = await createMessage(arg)
      console.log('Created:', created)
      break
    case 'latest':
      const latest = await getLatestMessage()
      console.log('Latest:', latest)
      break
    default:
      console.log('Usage:')
      console.log('  npx tsx db/cli.ts create [message]')
      console.log('  npx tsx db/cli.ts latest')
  }
  await pool.end()
}

main()
