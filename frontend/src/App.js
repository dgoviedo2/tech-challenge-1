import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [message, setMessage] = useState('Loading...');
  const backendUrl = 'http://localhost:8080';

  useEffect(() => {
    fetch(backendUrl)
      .then(res => res.json())
      .then(data => setMessage(`${data.message}: ${data.guid}`))
      .catch(() => setMessage('ERROR: Cannot connect to backend'));
  }, []);

  return (
    <div className="App">
      <h1>Tech Challenge</h1>
      <div style={{ 
        background: '#61dafb', 
        color: '#282c34', 
        padding: '20px', 
        borderRadius: '10px',
        margin: '20px',
        fontSize: '24px'
      }}>
        {message}
      </div>
      <p>Backend: {backendUrl}</p>
    </div>
  );
}

export default App;
