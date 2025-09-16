import React from 'react';
import styled from 'styled-components';
import { Link, useLocation } from 'react-router-dom';

const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: #191919;
  padding: 15px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  transition: all 0.3s ease;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 24px;
  font-weight: 700;
  color: #F8B742;
  text-transform: uppercase;
  font-family: 'Montserrat', sans-serif;

  @media (max-width: 768px) {
    font-size: 18px;
    gap: 8px;
  }
`;

const JusticeIcon = styled.svg`
  width: 32px;
  height: 32px;

  @media (max-width: 768px) {
    width: 24px;
    height: 24px;
  }
`;

const JusticeIconComponent = () => (
  <JusticeIcon viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L14 8H18L15 11L16 17L12 14L8 17L9 11L6 8H10L12 2Z" fill="#F8B742" stroke="#F8B742" strokeWidth="1"/>
    <path d="M7 21H17V19H7V21Z" fill="#F8B742"/>
  </JusticeIcon>
);

const NavList = styled.ul`
  list-style: none;
  display: flex;
  gap: 20px;
  margin: 0;
  padding: 0;
  align-items: center;

  @media (max-width: 1024px) {
    gap: 15px;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const NavItem = styled.li``;

const NavLink = styled(Link)`
  color: #ffffff;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  padding: 8px 16px;
  border-radius: 20px;
  transition: all 0.3s ease;
  font-family: 'Open Sans', sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.5px;

  &:hover {
    color: #191919;
    background: #F8B742;
    transform: translateY(-1px);
  }

  ${props => props.active && `
    color: #191919;
    background: #F8B742;
    font-weight: 600;
  `}
`;


const MobileMenu = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: block;
    color: #F8B742;
    font-size: 24px;
    cursor: pointer;
  }
`;

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <Nav>
      <Logo>
        <JusticeIconComponent />
        JusticeChain AI
      </Logo>
      <NavList>
        <NavItem>
          <NavLink to="/" active={isActive('/')}>
            Home
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink to="/police/manage-firs" active={isActive('/police/manage-firs')}>
            Police Portal
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink to="/court/portal" active={isActive('/court/portal')}>
            Court Portal
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink to="/citizen/file-complaint" active={isActive('/citizen/file-complaint')}>
            Citizen Portal
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink to="/court/ai-summarizer" active={isActive('/court/ai-summarizer')}>
            AI Features
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink to="/court/nlp-translation" active={isActive('/court/nlp-translation')}>
            Support
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink to="/citizen/upload-evidence" active={isActive('/citizen/upload-evidence')}>
            About
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink to="/login" active={isActive('/login')}>
            Login
          </NavLink>
        </NavItem>
      </NavList>
      <MobileMenu>
        ☰
      </MobileMenu>
    </Nav>
  );
};

export default Navbar;