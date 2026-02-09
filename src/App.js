import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [file, setFile] = useState(null);
  const [downloadUrl, setDownloadUrl] = useState('');
  const [loading, setLoading] = useState(false);

  // const API_URL = 'https://elevenlabs-bf0n.onrender.com' 

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);
    const res = await axios.post('http://localhost:5000/upload', formData);
    // const res = await axios.post(`${API_URL}/upload`, formData);
    setDownloadUrl(res.data.downloadUrl);
    setLoading(false);
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>Excel to Audio Generator</h1>
      <input
        type="file"
        accept=".xls,.xlsx"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <button onClick={handleUpload} disabled={loading}>
        {loading ? 'Processing...' : 'Upload & Generate'}
      </button>
      {downloadUrl && (
        <div>
          <p>Done! <a href={downloadUrl} download>Click here to download ZIP</a></p>
        </div>
      )}
    </div>
  );
}

export default App;
