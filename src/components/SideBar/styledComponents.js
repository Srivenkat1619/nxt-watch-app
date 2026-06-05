import styled from 'styled-components'

export const SidebarContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 250px;
  height: 90vh;
  background-color: ${props => (props.isDarkMode ? '#212121' : '#ffffff')};
  color: ${props => (props.isDarkMode ? '#ffffff' : '#231f20')};
  font-family: 'Roboto';
  flex-shrink: 0;

  @media (max-width: 767px) {
    display: none; /* Auto-hide sidebar layout on mobile screens per spec */
  }
`

export const NavLinksContainer = styled.ul`
  display: flex;
  flex-direction: column;
  padding-top: 20px;
  padding-left: 0;
  margin: 0;
  list-style-type: none;
`
export const NavListItem = styled.li`
  list-style-type: none;
  width: 100%;
`

export const NavLinkItem = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 12px 24px;
  background-color: ${props => {
    if (props.isActive) {
      return props.isDarkMode ? '#383838' : '#f1f5f9'
    }
    return 'transparent'
  }};
  cursor: pointer;
`

export const NavLinkText = styled.span`
  font-size: 14px;
  font-weight: ${props => (props.isActive ? 'bold' : '500')};
  color: ${props => (props.isDarkMode ? '#ffffff' : '#231f20')};
`

export const FooterContainer = styled.div`
  padding: 24px;
`

export const ContactUsHeading = styled.p`
  font-size: 16px;
  font-weight: bold;
  margin: 0;
  color: ${props => (props.isDarkMode ? '#ffffff' : '#231f20')};
`

export const SocialIconsWrapper = styled.div`
  display: flex;
  gap: 16px;
  margin-top: 16px;
  margin-bottom: 16px;
`

export const SocialImage = styled.img`
  width: 32px;
  height: 32px;
`

export const FooterText = styled.p`
  font-size: 14px;
  font-weight: 500;
  margin: 0;
  color: ${props => (props.isDarkMode ? '#e2e8f0' : '#475569')};
  line-height: 1.5;
`
