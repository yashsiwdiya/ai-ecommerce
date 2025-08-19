import { useEffect, useState } from 'react';
import axios from 'axios';

function HelloApiTest() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    axios.get('/api/hello') // This will go through Vite proxy
      .then((res) => setMessage(res.data.message))
      .catch((err) => console.error('Error fetching API:', err));
  }, []);

  return (
    <div>
      <h2>Backend Response:</h2>
      <p>{message || 'Loading...'}</p>
    </div>
  );
}

export default HelloApiTest;
