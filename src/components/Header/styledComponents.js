import styled from 'styled-components'

export const NavHeader = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 30px;
  width: 100%;
  height: 80px;
  background-color: ${props => (props.isDarkMode ? '#212121' : '#ffffff')};

  @media (max-width: 767px) {
    padding: 10px 16px;
    height: 60px;
  }
`

export const ActionsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
`

export const ThemeButton = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  outline: none;
`

export const ProfileImage = styled.img`
  width: 30px;
  height: 30px;

  @media (max-width: 767px) {
    display: none;
  }
`
export const HamburgerIconButton = styled.button`
  background: none;
  border: none;
  outline: none;
  cursor: pointer;
  @media screen and (min-width: 768px) {
    display: none;
  }
`

export const MobileMenuContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  background-color: ${props => (props.isDarkMode ? '#181818' : '#ffffff')};
  padding: 20px;
`

export const CloseButton = styled.button`
  align-self: flex-end;
  background: none;
  border: none;
  outline: none;
  cursor: pointer;
  margin-top: 10px;
`

export const NavLinksList = styled.ul`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  flex-grow: 1;
  padding: 0;
  margin: 0;
  list-style-type: none;
`

export const NavLinkItem = styled.li`
  display: flex;
  align-items: center;
  width: 100vw;
  padding: 10px 0 10px 30%;
  margin-bottom: 10px;
`

export const NavLinkText = styled.p`
  font-family: 'Roboto';
  font-size: 18px;
  font-weight: bold;
  color: ${props => (props.isDarkMode ? '#ffffff' : '#1e293b')};
  margin-left: 20px;
  text-decoration: none;
`

export const LogoutTriggerWrapper = styled.div`
  display: flex;
  align-items: center;
`

export const LogoutDesktopButton = styled.button`
  background-color: transparent;
  font-family: 'Roboto';
  font-weight: 500;
  font-size: 14px;
  padding: 6px 16px;
  border-radius: 4px;
  cursor: pointer;
  border: 1px solid ${props => (props.isDarkMode ? '#ffffff' : '#3b82f6')};
  color: ${props => (props.isDarkMode ? '#ffffff' : '#3b82f6')};
  outline: none;

  @media (max-width: 767px) {
    display: none;
  }
`

export const LogoutMobileButton = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  outline: none;

  @media (min-width: 768px) {
    display: none;
  }
`

export const ModalWrapper = styled.div`
  padding: 32px 48px;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  background-color: ${props => (props.isDarkMode ? '#212121' : '#ffffff')};
`

export const ModalText = styled.p`
  font-family: 'Roboto';
  font-size: 16px;
  font-weight: 500;
  margin-top: 0;
  margin-bottom: 32px;
  color: ${props => (props.isDarkMode ? '#ffffff' : '#00306e')};
`

export const ModalButtonsContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
`

export const CancelButton = styled.button`
  background-color: transparent;
  border: 1px solid #909090;
  color: #909090;
  padding: 10px 20px;
  font-weight: 500;
  border-radius: 4px;
  font-family: 'Roboto';
  cursor: pointer;
  outline: none;
`

export const ConfirmButton = styled.button`
  background-color: #3b82f6;
  color: #ffffff;
  border: none;
  padding: 10px 20px;
  font-weight: 500;
  border-radius: 4px;
  font-family: 'Roboto';
  cursor: pointer;
  outline: none;
`
