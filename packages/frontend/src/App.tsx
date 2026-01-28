import { useState } from 'react'
import { API_VERSION, HealthResponse } from 'shared'

function App() {
  const [result, setResult] = useState(`Click the button to check backend connection (API v${API_VERSION})`)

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
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Frontend</h1>
      <button onClick={checkBackend}>Check Backend</button>
      <div style={{ marginTop: '1rem', padding: '1rem', background: '#f0f0f0' }}>
        {result}
      </div>
    </div>
  )
}

export default App
