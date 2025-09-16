import React, { useState } from 'react';

const TrackCase = () => {
  const [caseId, setCaseId] = useState('');
  const [status, setStatus] = useState('');

  const handleTrack = () => {
    // Mock status
    setStatus('Case is under review by Police. Blockchain verification in progress.');
  };

  return (
    <div style={{ padding: '20px', backgroundImage: 'url(/images/citizen-bg.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', minHeight: '100vh', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(255, 255, 255, 0.8)' }}></div>
      <div style={{ position: 'relative', zIndex: 1 }}>
        <h1 style={{ color: '#3498db' }}>🔍 Track Case</h1>
        <p>Enter your case ID to track progress with Web3 transparency.</p>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <input
            type="text"
            value={caseId}
            onChange={(e) => setCaseId(e.target.value)}
            placeholder="Enter Case ID"
            style={{ padding: '10px', fontSize: '16px', width: '100%', borderRadius: '5px', border: '1px solid #bdc3c7' }}
          />
          <br />
          <button onClick={handleTrack} style={{ marginTop: '10px', padding: '10px 20px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            Track Case
          </button>
          {status && <p style={{ marginTop: '20px', padding: '10px', backgroundColor: '#d5dbdb', borderRadius: '5px' }}>{status}</p>}
        </div>
      </div>
    </div>
  );
};

export default TrackCase;