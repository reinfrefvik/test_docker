import { useState } from 'react'
import { API_VERSION, HealthResponse } from 'shared'
import { useMessages } from './hooks/useMessages';

const defaultMsg = 'Click the button to check backend connection';

function App() {
  const { messages, loading, error, addMessage, refetch } = useMessages();

  const [result, setResult] = useState(defaultMsg)

  const checkBackend = async () => {
    try {
      const response = await fetch('http://localhost:4001/api/health')
      const data: HealthResponse = await response.json()
      setResult(`Status: ${data.status} - ${data.message}`)
    } catch (error) {
      setResult(`Error: ${(error as Error).message}`)
    }
  }

  const resetResult = () => {
    setResult(defaultMsg)
  }

  const handleAddMessage = () => {
    if (!loading) {
      addMessage();
    }
  }

  const handleRefetch = () => {
    if (!loading) {
      refetch()
    }
  }

  return (
    <div className="p-8 font-sans">
      <h1 className="text-2xl font-bold mb-4">Frontend</h1>
      <button onClick={checkBackend} className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
        Check Backend
      </button>
      <button onClick={resetResult} className="px-4 py-2 ml-4 bg-blue-500 text-white rounded hover:bg-blue-600">
        Reset
      </button>
      <button onClick={handleAddMessage} className="px-4 py-2 ml-4 bg-blue-500 text-white rounded hover:bg-blue-600">
        addMessage
      </button>
      <button onClick={handleRefetch} className="px-4 py-2 ml-4 bg-blue-500 text-white rounded hover:bg-blue-600">
        handleRefetch
      </button>


      <div className="mt-4 p-4 bg-gray-100 rounded">
        {result}
      </div>
      <div className="mt-4 p-4 bg-gray-100 rounded">
        constant: {API_VERSION}
      </div>
      <div className="mt-4 p-4 bg-gray-100 rounded">
        <h2 className="font-bold mb-2">Messages</h2>
        {loading && <p>Loading...</p>}
        {error && <p className="text-red-500">{error}</p>}
        {!loading && messages.length === 0 && <p>No messages yet</p>}
        <ul>
          {messages.map(m => (
            <li key={m.id} className="py-1">
              <span className="text-gray-500">#{m.id}</span> {m.message}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App
