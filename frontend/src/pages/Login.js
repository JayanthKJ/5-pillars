// import React, { useState } from 'react';
// import styled from 'styled-components';
// import { Link } from 'react-router-dom';

// const LoginContainer = styled.div`
//   min-height: 100vh;
//   background: url('/images/background.jpg') no-repeat center center;
//   background-size: cover;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   padding: 20px;
//   font-family: 'Open Sans', sans-serif;
//   position: relative;

//   &::before {
//     content: '';
//     position: absolute;
//     top: 0;
//     left: 0;
//     right: 0;
//     bottom: 0;
//     background: rgba(25, 25, 25, 0.7);
//   }
// `;

// const LoginCard = styled.div`
//   background: #222;
//   border-radius: 15px;
//   padding: 40px;
//   width: 100%;
//   max-width: 500px;
//   box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
//   border: 1px solid #F8B742;
// `;

// const Title = styled.h1`
//   color: #F8B742;
//   text-align: center;
//   margin-bottom: 30px;
//   font-family: 'Montserrat', sans-serif;
//   text-transform: uppercase;
//   font-size: 2rem;
// `;

// const UserTypeSelector = styled.div`
//   display: flex;
//   margin-bottom: 30px;
//   background: #333;
//   border-radius: 10px;
//   padding: 5px;
// `;

// const UserTypeButton = styled.button`
//   flex: 1;
//   padding: 12px;
//   border: none;
//   background: ${props => props.active ? '#F8B742' : 'transparent'};
//   color: ${props => props.active ? '#191919' : '#fff'};
//   border-radius: 8px;
//   cursor: pointer;
//   font-family: 'Montserrat', sans-serif;
//   font-weight: 600;
//   text-transform: uppercase;
//   transition: all 0.3s ease;

//   &:hover {
//     background: ${props => props.active ? '#E4A939' : '#444'};
//   }
// `;

// const Form = styled.form`
//   display: flex;
//   flex-direction: column;
//   gap: 20px;
// `;

// const FormGroup = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 8px;
// `;

// const Label = styled.label`
//   color: #fff;
//   font-weight: 500;
//   font-size: 14px;
// `;

// const Input = styled.input`
//   padding: 15px;
//   border: 1px solid #444;
//   border-radius: 8px;
//   background: #333;
//   color: #fff;
//   font-size: 16px;
//   transition: all 0.3s ease;

//   &:focus {
//     outline: none;
//     border-color: #F8B742;
//     box-shadow: 0 0 0 2px rgba(248, 183, 66, 0.2);
//   }

//   &::placeholder {
//     color: #888;
//   }
// `;

// const Select = styled.select`
//   padding: 15px;
//   border: 1px solid #444;
//   border-radius: 8px;
//   background: #333;
//   color: #fff;
//   font-size: 16px;
//   cursor: pointer;
//   transition: all 0.3s ease;

//   &:focus {
//     outline: none;
//     border-color: #F8B742;
//     box-shadow: 0 0 0 2px rgba(248, 183, 66, 0.2);
//   }

//   option {
//     background: #333;
//     color: #fff;
//   }
// `;

// const LoginButton = styled.button`
//   background: #F8B742;
//   color: #191919;
//   border: none;
//   padding: 15px;
//   border-radius: 8px;
//   font-size: 16px;
//   font-weight: 600;
//   font-family: 'Montserrat', sans-serif;
//   text-transform: uppercase;
//   cursor: pointer;
//   transition: all 0.3s ease;
//   margin-top: 10px;

//   &:hover {
//     background: #E4A939;
//     transform: translateY(-2px);
//     box-shadow: 0 5px 15px rgba(248, 183, 66, 0.3);
//   }
// `;

// const Links = styled.div`
//   text-align: center;
//   margin-top: 20px;
//   color: #888;
//   font-size: 14px;

//   a {
//     color: #F8B742;
//     text-decoration: none;
//     margin: 0 5px;

//     &:hover {
//       text-decoration: underline;
//     }
//   }
// `;

// const Login = () => {
//   const [userType, setUserType] = useState('citizen');
//   const [formData, setFormData] = useState({
//     email: '',
//     password: '',
//     phone: '',
//     name: '',
//     badgeNumber: '',
//     department: '',
//     barNumber: '',
//     specialization: ''
//   });

//   const handleInputChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log('Login attempt:', { userType, ...formData });
//     // Handle login logic here
//   };

//   const renderFormFields = () => {
//     const commonFields = (
//       <>
//         <FormGroup>
//           <Label htmlFor="email">Email Address</Label>
//           <Input
//             type="email"
//             id="email"
//             name="email"
//             placeholder="Enter your email"
//             value={formData.email}
//             onChange={handleInputChange}
//             required
//           />
//         </FormGroup>
//         <FormGroup>
//           <Label htmlFor="password">Password</Label>
//           <Input
//             type="password"
//             id="password"
//             name="password"
//             placeholder="Enter your password"
//             value={formData.password}
//             onChange={handleInputChange}
//             required
//           />
//         </FormGroup>
//       </>
//     );

//     switch (userType) {
//       case 'citizen':
//         return (
//           <>
//             {commonFields}
//             <FormGroup>
//               <Label htmlFor="phone">Phone Number</Label>
//               <Input
//                 type="tel"
//                 id="phone"
//                 name="phone"
//                 placeholder="Enter your phone number"
//                 value={formData.phone}
//                 onChange={handleInputChange}
//               />
//             </FormGroup>
//             <FormGroup>
//               <Label htmlFor="name">Full Name</Label>
//               <Input
//                 type="text"
//                 id="name"
//                 name="name"
//                 placeholder="Enter your full name"
//                 value={formData.name}
//                 onChange={handleInputChange}
//               />
//             </FormGroup>
//           </>
//         );

//       case 'police':
//         return (
//           <>
//             {commonFields}
//             <FormGroup>
//               <Label htmlFor="badgeNumber">Badge Number</Label>
//               <Input
//                 type="text"
//                 id="badgeNumber"
//                 name="badgeNumber"
//                 placeholder="Enter your badge number"
//                 value={formData.badgeNumber}
//                 onChange={handleInputChange}
//                 required
//               />
//             </FormGroup>
//             <FormGroup>
//               <Label htmlFor="department">Department</Label>
//               <Select
//                 id="department"
//                 name="department"
//                 value={formData.department}
//                 onChange={handleInputChange}
//                 required
//               >
//                 <option value="">Select Department</option>
//                 <option value="patrol">Patrol Division</option>
//                 <option value="investigation">Criminal Investigation</option>
//                 <option value="cyber">Cyber Crime Unit</option>
//                 <option value="traffic">Traffic Division</option>
//                 <option value="special">Special Operations</option>
//               </Select>
//             </FormGroup>
//             <FormGroup>
//               <Label htmlFor="phone">Phone Number</Label>
//               <Input
//                 type="tel"
//                 id="phone"
//                 name="phone"
//                 placeholder="Enter your phone number"
//                 value={formData.phone}
//                 onChange={handleInputChange}
//               />
//             </FormGroup>
//           </>
//         );

//       case 'lawyer':
//         return (
//           <>
//             {commonFields}
//             <FormGroup>
//               <Label htmlFor="barNumber">Bar Registration Number</Label>
//               <Input
//                 type="text"
//                 id="barNumber"
//                 name="barNumber"
//                 placeholder="Enter your bar registration number"
//                 value={formData.barNumber}
//                 onChange={handleInputChange}
//                 required
//               />
//             </FormGroup>
//             <FormGroup>
//               <Label htmlFor="specialization">Legal Specialization</Label>
//               <Select
//                 id="specialization"
//                 name="specialization"
//                 value={formData.specialization}
//                 onChange={handleInputChange}
//                 required
//               >
//                 <option value="">Select Specialization</option>
//                 <option value="criminal">Criminal Law</option>
//                 <option value="civil">Civil Law</option>
//                 <option value="corporate">Corporate Law</option>
//                 <option value="family">Family Law</option>
//                 <option value="constitutional">Constitutional Law</option>
//                 <option value="international">International Law</option>
//               </Select>
//             </FormGroup>
//             <FormGroup>
//               <Label htmlFor="phone">Phone Number</Label>
//               <Input
//                 type="tel"
//                 id="phone"
//                 name="phone"
//                 placeholder="Enter your phone number"
//                 value={formData.phone}
//                 onChange={handleInputChange}
//               />
//             </FormGroup>
//             <FormGroup>
//               <Label htmlFor="name">Full Name</Label>
//               <Input
//                 type="text"
//                 id="name"
//                 name="name"
//                 placeholder="Enter your full name"
//                 value={formData.name}
//                 onChange={handleInputChange}
//               />
//             </FormGroup>
//           </>
//         );

//       default:
//         return commonFields;
//     }
//   };

//   return (
//     <LoginContainer>
//       <LoginCard>
//         <Title>Login to JusticeChain AI</Title>

//         <UserTypeSelector>
//           <UserTypeButton
//             active={userType === 'citizen'}
//             onClick={() => setUserType('citizen')}
//           >
//             Citizen
//           </UserTypeButton>
//           <UserTypeButton
//             active={userType === 'police'}
//             onClick={() => setUserType('police')}
//           >
//             Police
//           </UserTypeButton>
//           <UserTypeButton
//             active={userType === 'lawyer'}
//             onClick={() => setUserType('lawyer')}
//           >
//             Lawyer
//           </UserTypeButton>
//         </UserTypeSelector>

//         <Form onSubmit={handleSubmit}>
//           {renderFormFields()}
//           <LoginButton type="submit">
//             Login as {userType.charAt(0).toUpperCase() + userType.slice(1)}
//           </LoginButton>
//         </Form>

//         <Links>
//           <Link to="/forgot-password">Forgot Password?</Link> |
//           <Link to="/register">Create Account</Link>
//         </Links>
//       </LoginCard>
//     </LoginContainer>
//   );
// };

// export default Login;