import React, { useState } from 'react';

const NLPTranslation = () => {
  const [audioFile, setAudioFile] = useState(null);
  const [transcription, setTranscription] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [translatedText, setTranslatedText] = useState('');

  const handleFileUpload = (e) => {
    setAudioFile(e.target.files[0]);
  };

  const handleTranscribe = () => {
    // Mock transcription
    setTranscription('Transcription successful. [Sample court hearing text: The judge has entered the courtroom. All rise. The case of State vs. Defendant is now in session.]');
  };

  const handleTranslate = () => {
    // Mock translation
    setTranslatedText(`(Translated to ${selectedLanguage}): न्यायालय में न्यायाधीश प्रवेश कर चुके हैं। सभी खड़े हो जाएं। राज्य बनाम प्रतिवादी का मामला अब शुरू हो रहा है।`);
  };

  const downloadText = (text, filename) => {
    const element = document.createElement('a');
    const file = new Blob([text], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const downloadAsTXT = () => {
    downloadText(transcription, 'transcript.txt');
  };

  const downloadTranslationAsTXT = () => {
    downloadText(translatedText, 'translation.txt');
  };

  // Placeholder for PDF download - for now, same as TXT
  const downloadAsPDF = () => {
    downloadText(transcription, 'transcript.pdf');
  };

  const downloadTranslationAsPDF = () => {
    downloadText(translatedText, 'translation.pdf');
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
          NLP Courtroom Assistant – JusticeChain AI
        </h1>

        {/* Main Container */}
        <div style={{
          display: 'flex',
          flexDirection: window.innerWidth > 768 ? 'row' : 'column',
          gap: '20px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {/* Left Side: Upload and Transcribe */}
          <div style={{
            flex: 1,
            borderRadius: '15px',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
            padding: '20px'
          }}>
            <h2 style={{ color: 'white', marginBottom: '20px' }}>🎤 Upload Audio File</h2>
            <input
              type="file"
              accept=".mp3,.wav"
              onChange={handleFileUpload}
              style={{
                marginBottom: '20px',
                padding: '10px',
                border: '1px solid #bdc3c7',
                borderRadius: '5px',
                width: '100%',
                color: 'white',
                backgroundColor: 'transparent'
              }}
            />
            {audioFile && <p style={{ color: 'white' }}>Selected: {audioFile.name}</p>}
            <button
              onClick={handleTranscribe}
              style={{
                padding: '10px 20px',
                backgroundColor: '#001f3f',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                marginBottom: '20px',
                transition: 'background-color 0.3s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#003366'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#001f3f'}
            >
              📝 Transcribe
            </button>
            {transcription && (
              <div>
                <h3 style={{ color: 'white' }}>Transcription Output:</h3>
                <textarea
                  value={transcription}
                  readOnly
                  rows="10"
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: '5px',
                    border: '1px solid #bdc3c7',
                    resize: 'vertical',
                    color: 'white',
                    backgroundColor: 'transparent'
                  }}
                />
                <div style={{ marginTop: '10px' }}>
                  <button
                    onClick={downloadAsTXT}
                    style={{
                      padding: '5px 10px',
                      backgroundColor: '#001f3f',
                      color: 'white',
                      border: 'none',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      marginRight: '10px',
                      transition: 'background-color 0.3s'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#003366'}
                    onMouseOut={(e) => e.target.style.backgroundColor = '#001f3f'}
                  >
                    Download TXT
                  </button>
                  <button
                    onClick={downloadAsPDF}
                    style={{
                      padding: '5px 10px',
                      backgroundColor: '#001f3f',
                      color: 'white',
                      border: 'none',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      transition: 'background-color 0.3s'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#003366'}
                    onMouseOut={(e) => e.target.style.backgroundColor = '#001f3f'}
                  >
                    Download PDF
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Side: Translation */}
          <div style={{
            flex: 1,
            borderRadius: '15px',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
            padding: '20px'
          }}>
            <h2 style={{ color: 'white', marginBottom: '20px' }}>🌐 Translation</h2>
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              style={{
                marginBottom: '20px',
                padding: '10px',
                border: '1px solid #bdc3c7',
                borderRadius: '5px',
                width: '100%',
                color: 'white',
                backgroundColor: 'transparent'
              }}
            >
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
              <option value="Kannada">Kannada</option>
              <option value="Tamil">Tamil</option>
              <option value="Telugu">Telugu</option>
            </select>
            <button
              onClick={handleTranslate}
              style={{
                padding: '10px 20px',
                backgroundColor: '#001f3f',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                marginBottom: '20px',
                transition: 'background-color 0.3s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#003366'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#001f3f'}
            >
              Translate
            </button>
            {translatedText && (
              <div>
                <h3 style={{ color: 'white' }}>Translated Text:</h3>
                <div style={{
                  padding: '10px',
                  backgroundColor: 'transparent',
                  borderRadius: '5px',
                  border: '1px solid #bdc3c7',
                  color: 'white'
                }}>
                  {translatedText}
                </div>
                <div style={{ marginTop: '10px' }}>
                  <button
                    onClick={downloadTranslationAsTXT}
                    style={{
                      padding: '5px 10px',
                      backgroundColor: '#001f3f',
                      color: 'white',
                      border: 'none',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      marginRight: '10px',
                      transition: 'background-color 0.3s'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#003366'}
                    onMouseOut={(e) => e.target.style.backgroundColor = '#001f3f'}
                  >
                    Download TXT
                  </button>
                  <button
                    onClick={downloadTranslationAsPDF}
                    style={{
                      padding: '5px 10px',
                      backgroundColor: '#001f3f',
                      color: 'white',
                      border: 'none',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      transition: 'background-color 0.3s'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#003366'}
                    onMouseOut={(e) => e.target.style.backgroundColor = '#001f3f'}
                  >
                    Download PDF
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NLPTranslation;