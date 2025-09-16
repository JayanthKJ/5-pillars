import React, { useState } from 'react';

const AISummarizer = () => {
  const [judgmentText, setJudgmentText] = useState('');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [summary, setSummary] = useState([]);

  const mockSummary = [
    "The court found the defendant guilty of theft based on eyewitness testimony and CCTV footage.",
    "Compensation of ₹50,000 was awarded to the plaintiff for damages caused.",
    "The case was resolved in 6 months due to efficient evidence presentation.",
    "Legal fees were split equally between both parties.",
    "The judgment emphasizes the importance of digital evidence in modern trials.",
    "Appeal options are available within 30 days of the verdict."
  ];

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file && (file.type === 'application/pdf' || file.type.includes('word'))) {
      setUploadedFile(file);
    } else {
      alert('Please upload a PDF or DOC file.');
    }
  };

  const handleGenerateSummary = () => {
    if (!judgmentText.trim() && !uploadedFile) {
      alert('Please enter judgment text or upload a file.');
      return;
    }
    // Mock summary generation
    setSummary(mockSummary);
  };

  const downloadSummary = () => {
    const summaryText = summary.map(point => `• ${point}`).join('\n');
    const element = document.createElement('a');
    const file = new Blob([`AI Judgment Summary:\n\n${summaryText}`], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'judgment-summary.txt';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const copyToClipboard = () => {
    const summaryText = summary.map(point => `• ${point}`).join('\n');
    navigator.clipboard.writeText(`AI Judgment Summary:\n\n${summaryText}`);
    alert('Summary copied to clipboard!');
  };

  return (
    <div style={{
      padding: '20px',
      backgroundImage: 'url(/images/citizen-bg.jpg)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      minHeight: '100vh',
      position: 'relative',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Top Banner */}
        <h1 style={{
          textAlign: 'center',
          color: 'white',
          marginBottom: '20px',
          fontSize: '2.5em'
        }}>
          AI Judgment Summarizer – JusticeChain AI
        </h1>

        {/* Main Card */}
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          borderRadius: '15px',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
          padding: '20px',
          display: 'flex',
          flexDirection: window.innerWidth > 768 ? 'row' : 'column',
          gap: '20px'
        }}>
          {/* Input Section */}
          <div style={{
            flex: 1,
            padding: '20px'
          }}>
            <h2 style={{ color: '#001f3f', marginBottom: '20px' }}>📝 Input Judgment</h2>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '10px', color: '#001f3f', fontWeight: 'bold' }}>
                Paste Judgment Text
              </label>
              <textarea
                value={judgmentText}
                onChange={(e) => setJudgmentText(e.target.value)}
                placeholder="Paste the full judgment text here..."
                rows="10"
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '5px',
                  border: '1px solid #bdc3c7',
                  resize: 'vertical',
                  fontSize: '16px'
                }}
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '10px', color: '#001f3f', fontWeight: 'bold' }}>
                Or Upload Judgment File
              </label>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileUpload}
                style={{
                  marginBottom: '10px',
                  padding: '10px',
                  border: '1px solid #bdc3c7',
                  borderRadius: '5px',
                  width: '100%'
                }}
              />
              {uploadedFile && <p style={{ color: '#001f3f' }}>File uploaded: {uploadedFile.name}</p>}
            </div>

            <button
              onClick={handleGenerateSummary}
              style={{
                padding: '10px 20px',
                backgroundColor: 'transparent',
                color: 'white',
                border: '2px solid white',
                borderRadius: '5px',
                cursor: 'pointer',
                fontSize: '16px',
                transition: 'background-color 0.3s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
              onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
            >
              🚀 Generate Summary
            </button>
          </div>

          {/* Output Section */}
          <div style={{
            flex: 1,
            padding: '20px'
          }}>
            <h2 style={{ color: '#001f3f', marginBottom: '20px' }}>📋 AI Summary Output</h2>

            {summary.length > 0 ? (
              <div>
                <h3 style={{ color: '#001f3f', marginBottom: '15px' }}>Citizen-Friendly Summary:</h3>
                <ul style={{
                  listStyle: 'none',
                  padding: 0,
                  backgroundColor: '#f8f9fa',
                  borderRadius: '5px',
                  padding: '15px',
                  border: '1px solid #bdc3c7'
                }}>
                  {summary.map((point, index) => (
                    <li key={index} style={{
                      marginBottom: '10px',
                      padding: '8px',
                      backgroundColor: 'white',
                      borderRadius: '3px',
                      borderLeft: '4px solid #001f3f'
                    }}>
                      • {point}
                    </li>
                  ))}
                </ul>

                <div style={{ marginTop: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <button
                    onClick={downloadSummary}
                    style={{
                      padding: '10px 15px',
                      backgroundColor: 'transparent',
                      color: 'white',
                      border: '2px solid white',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      transition: 'background-color 0.3s'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
                    onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
                  >
                    📄 Download Summary (PDF)
                  </button>
                  <button
                    onClick={copyToClipboard}
                    style={{
                      padding: '10px 15px',
                      backgroundColor: 'transparent',
                      color: 'white',
                      border: '2px solid white',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      transition: 'background-color 0.3s'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
                    onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
                  >
                    📋 Copy to Clipboard
                  </button>
                </div>
              </div>
            ) : (
              <div style={{
                textAlign: 'center',
                padding: '40px 20px',
                color: '#001f3f',
                backgroundColor: '#f8f9fa',
                borderRadius: '5px',
                border: '2px dashed #bdc3c7'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '15px' }}>🤖</div>
                <p style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '10px' }}>
                  Ready to Generate Summary
                </p>
                <p style={{ fontSize: '1rem', lineHeight: '1.6' }}>
                  Enter judgment text or upload a PDF/DOC file, then click "Generate Summary" to see the AI-generated citizen-friendly summary.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AISummarizer;
