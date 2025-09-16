import React from 'react';
import styled from 'styled-components';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import FileComplaint from './pages/FileComplaint';
import CrimeIdentifiers from './pages/CrimeIdentifiers';
import UploadEvidence from './pages/UploadEvidence';
import TrackCase from './pages/TrackCase';
import CaseStatus from './pages/CaseStatus';
import Dashboard from './pages/Dashboard';
import ManageFIRs from './pages/ManageFIRs';
import EvidenceLocker from './pages/EvidenceLocker';
import AISummarizer from './pages/AISummarizer';
import NLPTranslation from './pages/NLPTranslation';
import DelayPredictor from './pages/DelayPredictor';
import CourtPortal from './pages/CourtPortal';
import './App.css';

const MainContainer = styled.main`
  padding-top: 80px; /* Account for fixed navbar */
  min-height: 100vh;
`;

function App() {
  return (
    <Router>
      <Navbar />
      <MainContainer>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/citizen/file-complaint" element={<FileComplaint />} />
          <Route path="/crime-identifiers" element={<CrimeIdentifiers />} />
          <Route path="/citizen/upload-evidence" element={<UploadEvidence />} />
          <Route path="/citizen/track-case" element={<TrackCase />} />
          <Route path="/case-status" element={<CaseStatus />} />
          <Route path="/police/dashboard" element={<Dashboard />} />
          <Route path="/police/manage-firs" element={<ManageFIRs />} />
          <Route path="/police/evidence-locker" element={<EvidenceLocker />} />
          <Route path="/court/ai-summarizer" element={<AISummarizer />} />
          <Route path="/court/nlp-translation" element={<NLPTranslation />} />
          <Route path="/court/delay-predictor" element={<DelayPredictor />} />
          <Route path="/court/portal" element={<CourtPortal />} />
        </Routes>
      </MainContainer>
    </Router>
  );
}

export default App;
