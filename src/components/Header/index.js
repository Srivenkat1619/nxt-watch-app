import Popup from 'reactjs-popup'
import {withRouter, Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import {FaMoon} from 'react-icons/fa'
import {FiSun, FiLogOut} from 'react-icons/fi'
import {GiHamburgerMenu} from 'react-icons/gi'
import {IoMdClose} from 'react-icons/io'
import {AiFillHome} from 'react-icons/ai'
import {HiFire} from 'react-icons/hi'
import {SiYoutubegaming} from 'react-icons/si'
import {CgPlayListAdd} from 'react-icons/cg'

import NxtWatchContext from '../../context/NxtWatchContext'
import {
  NavHeader,
  ActionsContainer,
  ThemeButton,
  ProfileImage,
  LogoutTriggerWrapper,
  LogoutDesktopButton,
  LogoutMobileButton,
  ModalWrapper,
  ModalText,
  ModalButtonsContainer,
  CancelButton,
  ConfirmButton,
  HamburgerIconButton,
  MobileMenuContainer,
  CloseButton,
  NavLinksList,
  NavLinkItem,
  NavLinkText,
} from './styledComponents'

const Header = props => (
  <NxtWatchContext.Consumer>
    {value => {
      const {isDarkMode, toggleTheme} = value

      const logoImg = isDarkMode
        ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

      const onClickLogout = () => {
        Cookies.remove('jwt_token')
        const {history} = props
        history.replace('/login')
      }

      return (
        <NavHeader data-testid="header" isDarkMode={isDarkMode}>
          <div>
            <Link to="/">
              <img src={logoImg} alt="website logo" style={{width: '120px'}} />
            </Link>
          </div>
          <ActionsContainer>
            <ThemeButton
              type="button"
              data-testid="theme"
              onClick={toggleTheme}
            >
              {isDarkMode ? (
                <FiSun color="#ffffff" size={25} />
              ) : (
                <FaMoon size={25} />
              )}
            </ThemeButton>

            <HamburgerIconButton type="button">
              <Popup
                modal
                className="popup-content"
                trigger={
                  <GiHamburgerMenu
                    size={25}
                    color={isDarkMode ? '#ffffff' : '#000000'}
                  />
                }
              >
                {close => (
                  <MobileMenuContainer isDarkMode={isDarkMode}>
                    <CloseButton type="button" onClick={() => close()}>
                      <IoMdClose
                        size={30}
                        color={isDarkMode ? '#ffffff' : '#000000'}
                      />
                    </CloseButton>
                    <NavLinksList>
                      <Link to="/" style={{textDecoration: 'none'}}>
                        <NavLinkItem>
                          <AiFillHome
                            size={24}
                            color={isDarkMode ? '#ffffff' : '#000000'}
                          />
                          <NavLinkText isDarkMode={isDarkMode}>
                            Home
                          </NavLinkText>
                        </NavLinkItem>
                      </Link>

                      <Link to="/trending" style={{textDecoration: 'none'}}>
                        <NavLinkItem>
                          <HiFire
                            size={24}
                            color={isDarkMode ? '#ffffff' : '#000000'}
                          />
                          <NavLinkText isDarkMode={isDarkMode}>
                            Trending
                          </NavLinkText>
                        </NavLinkItem>
                      </Link>

                      <Link to="/gaming" style={{textDecoration: 'none'}}>
                        <NavLinkItem>
                          <SiYoutubegaming
                            size={24}
                            color={isDarkMode ? '#ffffff' : '#000000'}
                          />
                          <NavLinkText isDarkMode={isDarkMode}>
                            Gaming
                          </NavLinkText>
                        </NavLinkItem>
                      </Link>

                      <Link to="/saved-videos" style={{textDecoration: 'none'}}>
                        <NavLinkItem>
                          <CgPlayListAdd
                            size={24}
                            color={isDarkMode ? '#ffffff' : '#000000'}
                          />
                          <NavLinkText isDarkMode={isDarkMode}>
                            Saved videos
                          </NavLinkText>
                        </NavLinkItem>
                      </Link>
                    </NavLinksList>
                  </MobileMenuContainer>
                )}
              </Popup>
            </HamburgerIconButton>

            <ProfileImage
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
              alt="profile"
            />

            <Popup
              modal
              trigger={
                <LogoutTriggerWrapper>
                  <LogoutDesktopButton type="button" isDarkMode={isDarkMode}>
                    Logout
                  </LogoutDesktopButton>
                  <LogoutMobileButton type="button">
                    <FiLogOut
                      size={25}
                      color={isDarkMode ? '#ffffff' : '#000000'}
                    />
                  </LogoutMobileButton>
                </LogoutTriggerWrapper>
              }
              className="popup-content"
            >
              {close => (
                <ModalWrapper isDarkMode={isDarkMode}>
                  <ModalText isDarkMode={isDarkMode}>
                    Are you sure, you want to logout?
                  </ModalText>
                  <ModalButtonsContainer>
                    <CancelButton type="button" onClick={() => close()}>
                      Cancel
                    </CancelButton>
                    <ConfirmButton type="button" onClick={onClickLogout}>
                      Confirm
                    </ConfirmButton>
                  </ModalButtonsContainer>
                </ModalWrapper>
              )}
            </Popup>
          </ActionsContainer>
        </NavHeader>
      )
    }}
  </NxtWatchContext.Consumer>
)

export default withRouter(Header)
