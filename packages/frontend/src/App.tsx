import { useState } from 'react'
import { API_VERSION, HealthResponse } from 'shared'

function App() {
  const [result, setResult] = useState(`Click the button to check backend connection`)

  const checkBackend = async () => {
    try {
      const response = await fetch('http://localhost:4001/api/health')
      const data: HealthResponse = await response.json()
      setResult(`Status: ${data.status} - ${data.message}`)
    } catch (error) {
      setResult(`Error: ${(error as Error).message}`)
    }
  }

  return (
    <div className="p-8 font-sans">
      <h1 className="text-2xl font-bold mb-4">Frontend</h1>
      <button onClick={checkBackend} className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
        Check Backend
      </button>
      <div className="mt-4 p-4 bg-gray-100 rounded">
        {result}
      </div>

      <div className="mt-4 p-4 bg-gray-100 rounded">
        constant: {API_VERSION}
      </div>
    </div>
  )
}

export default App
