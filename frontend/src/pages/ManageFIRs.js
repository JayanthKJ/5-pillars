import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { Link } from 'react-router-dom';
import BackButton from '../components/BackButton';

// Keyframes for animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

// Styled components
const Container = styled.div`
  min-height: 100vh;
  background: url('/images/police-bg.jpg') no-repeat center center;
  background-size: cover;
  position: relative;
  overflow: hidden;
  padding: 120px 20px 80px;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.3);
    pointer-events: none;
  }
`;

const Content = styled.div`
  max-width: 800px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
  animation: ${fadeIn} 0.8s ease-out;
`;

const Title = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  color: #ffffff;
  text-align: center;
  margin-bottom: 20px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);

  @media (max-width: 768px) {
    font-size: 2.2rem;
  }
`;

const FormCard = styled.div`
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(25px);
  border-radius: 24px;
  padding: 50px;
  box-shadow:
    0 20px 40px rgba(0, 0, 0, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
  margin-bottom: 30px;

  @media (max-width: 768px) {
    padding: 30px 25px;
  }
`;

const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 25px;
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 20px;
  background: rgba(255, 255, 255, 0.05);
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  color: #ffffff;
  font-size: 1rem;
  font-family: inherit;
  transition: all 0.3s ease;

  &::placeholder {
    color: #b8c5d1;
    opacity: 0.7;
  }

  &:focus {
    outline: none;
    border-color: #00d4ff;
    box-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
    background: rgba(255, 255, 255, 0.08);
  }
`;

const StyledSelect = styled.select`
  width: 100%;
  padding: 20px;
  background: rgba(255, 255, 255, 0.05);
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  color: #ffffff;
  font-size: 1rem;
  font-family: inherit;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #00d4ff;
    box-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
    background: rgba(255, 255, 255, 0.08);
  }

  option {
    background: #191919;
    color: #ffffff;
  }
`;

const StyledTextarea = styled.textarea`
  width: 100%;
  min-height: 150px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.05);
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  color: #ffffff;
  font-size: 1rem;
  font-family: inherit;
  resize: vertical;
  transition: all 0.3s ease;

  &::placeholder {
    color: #b8c5d1;
    opacity: 0.7;
  }

  &:focus {
    outline: none;
    border-color: #ffffff;
    box-shadow: 0 0 20px rgba(255, 255, 255, 0.3);
    background: rgba(255, 255, 255, 0.08);
  }
`;

const SubmitButton = styled.button`
  padding: 18px 40px;
  background: linear-gradient(135deg, #00d4ff 0%, #3498db 100%);
  color: #ffffff;
  border: none;
  border-radius: 30px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 8px 25px rgba(0, 212, 255, 0.3);
  align-self: center;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 35px rgba(0, 212, 255, 0.4);
    background: linear-gradient(135deg, #3498db 0%, #2980b9 100%);
  }

  &:active {
    transform: translateY(-1px);
  }

  @media (max-width: 768px) {
    padding: 16px 32px;
    font-size: 1rem;
  }
`;

const FloatingButton = styled(Link)`
  position: fixed;
  bottom: 20px;
  right: 20px;
  padding: 15px 25px;
  background: linear-gradient(135deg, #F8B742 0%, #e67e22 100%);
  color: #191919;
  text-decoration: none;
  border-radius: 50px;
  font-weight: 600;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  box-shadow: 0 6px 20px rgba(248, 183, 66, 0.3);
  z-index: 10;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 30px rgba(248, 183, 66, 0.4);
    background: linear-gradient(135deg, #e67e22 0%, #d35400 100%);
  }

  @media (max-width: 768px) {
    padding: 12px 20px;
    font-size: 0.8rem;
  }
`;

const ManageFIRs = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    contact: '',
    crimeType: '',
    location: '',
    dateTime: '',
    complaint: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('FIR submitted successfully!');
    // Here you would handle form submission
  };

  return (
    <Container>
      <BackButton />
      <Content>
        <Title>File New FIR</Title>

        <FormCard>
          <StyledForm onSubmit={handleSubmit}>
            <StyledInput
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Full Name of Complainant"
              required
            />
            <StyledInput
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              placeholder="Contact Information"
              required
            />
            <StyledSelect
              name="crimeType"
              value={formData.crimeType}
              onChange={handleChange}
              required
            >
              <option value="">Select Type of Crime</option>
              <option value="theft">Theft</option>
              <option value="assault">Assault</option>
              <option value="cybercrime">Cybercrime</option>
              <option value="murder">Murder</option>
              <option value="fraud">Fraud</option>
              <option value="other">Other</option>
            </StyledSelect>
            <StyledInput
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Location of Incident"
              required
            />
            <StyledInput
              type="datetime-local"
              name="dateTime"
              value={formData.dateTime}
              onChange={handleChange}
              required
            />
            <StyledTextarea
              name="complaint"
              value={formData.complaint}
              onChange={handleChange}
              placeholder="Detailed Complaint (max 500 words)"
              maxLength="500"
              required
            />
            <SubmitButton type="submit">
              Submit FIR
            </SubmitButton>
          </StyledForm>
        </FormCard>

        <FloatingButton to="/crime-identifiers">
          Crime Identifiers
        </FloatingButton>
      </Content>
    </Container>
  );
};

export default ManageFIRs;