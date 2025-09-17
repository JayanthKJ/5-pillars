import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Container = styled.div`
  min-height: 100vh;
  background: url('/images/login.jpg') no-repeat center center;
  background-size: cover;
  background-attachment: fixed;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  font-family: 'Inter', sans-serif;
  position: relative;
`;

const LoginCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border-radius: 20px;
  padding: 50px;
  width: 100%;
  max-width: 500px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.1);
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(255, 215, 0, 0.1), rgba(255, 140, 0, 0.1));
    border-radius: 20px;
    z-index: -1;
  }
`;

const Title = styled.h1`
  color: #ffffff;
  text-align: center;
  margin-bottom: 40px;
  font-family: 'Montserrat', sans-serif;
  font-size: 2.5rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  text-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 25px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  color: #ffffff;
  font-weight: 500;
  font-size: 14px;
  letter-spacing: 0.5px;
`;

const Input = styled.input`
  padding: 18px 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  color: #ffffff;
  font-size: 16px;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);

  &:focus {
    outline: none;
    border-color: #ffd700;
    box-shadow: 0 0 0 3px rgba(255, 215, 0, 0.2);
    background: rgba(255, 255, 255, 0.1);
  }

  &::placeholder {
    color: rgba(255, 255, 255, 0.6);
  }
`;

const Select = styled.select`
  padding: 18px 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  color: #ffffff;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);

  &:focus {
    outline: none;
    border-color: #ffd700;
    box-shadow: 0 0 0 3px rgba(255, 215, 0, 0.2);
    background: rgba(255, 255, 255, 0.1);
  }

  option {
    background: #1a1a2e;
    color: #ffffff;
  }
`;

const LoginButton = styled.button`
  background: linear-gradient(135deg, #ffd700, #ff8c00);
  color: #1a1a2e;
  border: none;
  padding: 20px;
  border-radius: 12px;
  font-size: 18px;
  font-weight: 700;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 20px;
  letter-spacing: 1px;

  &:hover {
    background: linear-gradient(135deg, #ffed4e, #ffa726);
    transform: translateY(-3px);
    box-shadow: 0 10px 30px rgba(255, 215, 0, 0.4);
  }
`;

const BackButton = styled.button`
  background: transparent;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 12px 20px;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 20px;
  align-self: flex-start;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: #ffd700;
  }
`;

const Message = styled.p`
  color: #ff6b6b;
  text-align: center;
  margin-top: 15px;
  font-size: 14px;
  background: rgba(255, 107, 107, 0.1);
  padding: 10px;
  border-radius: 8px;
  border: 1px solid rgba(255, 107, 107, 0.3);
`;

const CourtLogin = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    courtType: '',
    state: '',
    district: '',
    courtName: '',
    judgeId: '',
    password: ''
  });
  const [message, setMessage] = useState('');

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Check if all required fields are filled
    if (!formData.courtType || !formData.state || !formData.district || !formData.courtName || !formData.judgeId || !formData.password) {
      setMessage('Please fill in all required fields.');
      return;
    }

    // Check specific credentials for Judge ID and Password
    if (formData.judgeId === 'judge123' && formData.password === 'password') {
      login('court', formData); // Set user as logged in
      navigate('/court/portal');
    } else {
      setMessage('Invalid Judge ID or Password. Please check your credentials and try again, or go back to login.');
    }
  };

  return (
    <Container>
      <LoginCard>
        <BackButton onClick={() => navigate('/login')}>← Back to Login</BackButton>
        <Title>Court Login</Title>
        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label htmlFor="courtType">Court Type</Label>
            <Select
              id="courtType"
              name="courtType"
              value={formData.courtType}
              onChange={handleInputChange}
              required
            >
              <option value="">Select Court Type</option>
              <option value="supreme-court">Supreme Court</option>
              <option value="high-court">High Court</option>
              <option value="district-court">District Court</option>
              <option value="sessions-court">Sessions Court</option>
              <option value="magistrate-court">Magistrate Court</option>
              <option value="family-court">Family Court</option>
              <option value="labour-court">Labour Court</option>
              <option value="consumer-court">Consumer Court</option>
            </Select>
          </FormGroup>

          <FormGroup>
            <Label htmlFor="state">State</Label>
            <Select
              id="state"
              name="state"
              value={formData.state}
              onChange={handleInputChange}
              required
            >
              <option value="">Select State</option>
              <option value="andhra-pradesh">Andhra Pradesh</option>
              <option value="karnataka">Karnataka</option>
              <option value="tamil-nadu">Tamil Nadu</option>
              <option value="telangana">Telangana</option>
              <option value="maharashtra">Maharashtra</option>
              <option value="gujarat">Gujarat</option>
              <option value="rajasthan">Rajasthan</option>
              <option value="delhi">Delhi</option>
              <option value="uttar-pradesh">Uttar Pradesh</option>
            </Select>
          </FormGroup>

          <FormGroup>
            <Label htmlFor="district">District</Label>
            <Input
              type="text"
              id="district"
              name="district"
              placeholder="Enter District"
              value={formData.district}
              onChange={handleInputChange}
              required
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="courtName">Court Name</Label>
            <Input
              type="text"
              id="courtName"
              name="courtName"
              placeholder="Enter Court Name"
              value={formData.courtName}
              onChange={handleInputChange}
              required
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="judgeId">Judge ID / Court Code</Label>
            <Input
              type="text"
              id="judgeId"
              name="judgeId"
              placeholder="Enter Judge ID / Court Code"
              value={formData.judgeId}
              onChange={handleInputChange}
              required
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="password">Password</Label>
            <Input
              type="password"
              id="password"
              name="password"
              placeholder="Enter Password"
              value={formData.password}
              onChange={handleInputChange}
              required
            />
          </FormGroup>

          <LoginButton type="submit">Login to Court Portal</LoginButton>
        </Form>
        {message && <Message>{message}</Message>}
      </LoginCard>
    </Container>
  );
};

export default CourtLogin;