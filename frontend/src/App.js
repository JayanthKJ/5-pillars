import React from 'react';
import styled from 'styled-components';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import PoliceLogin from './pages/PoliceLogin';
import CourtLogin from './pages/CourtLogin';
import CitizenLogin from './pages/CitizenLogin';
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
    <AuthProvider>
      <Router>
        <Navbar />
        <MainContainer>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/police-login" element={<PoliceLogin />} />
            <Route path="/court-login" element={<CourtLogin />} />
            <Route path="/citizen-login" element={<CitizenLogin />} />
            <Route path="/citizen/file-complaint" element={<FileComplaint />} />
            <Route path="/crime-identifiers" element={<CrimeIdentifiers />} />
            <Route path="/citizen/upload-evidence" element={<UploadEvidence />} />
            <Route path="/citizen/track-case" element={<TrackCase />} />
            <Route path="/case-status" element={<CaseStatus />} />
            <Route path="/police/dashboard" element={
              <ProtectedRoute userType="police">
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/police/manage-firs" element={<ManageFIRs />} />
            <Route path="/police/evidence-locker" element={<EvidenceLocker />} />
            <Route path="/court/ai-summarizer" element={<AISummarizer />} />
            <Route path="/court/nlp-translation" element={<NLPTranslation />} />
            <Route path="/court/delay-predictor" element={<DelayPredictor />} />
            <Route path="/court/portal" element={<CourtPortal />} />
          </Routes>
        </MainContainer>
      </Router>
    </AuthProvider>
  );
}

export default App;
