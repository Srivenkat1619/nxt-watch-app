import {Link, withRouter} from 'react-router-dom'

import {AiFillHome} from 'react-icons/ai'
import {HiFire} from 'react-icons/hi'
import {SiYoutubegaming} from 'react-icons/si'
import {MdPlaylistAdd} from 'react-icons/md'

import NxtWatchContext from '../../context/NxtWatchContext'

import {
  SidebarContainer,
  NavLinksContainer,
  NavListItem,
  NavLinkItem,
  NavLinkText,
  FooterContainer,
  ContactUsHeading,
  SocialIconsWrapper,
  SocialImage,
  FooterText,
} from './styledComponents'

const SideBar = props => {
  const {location} = props
  const {pathname} = location

  return (
    <NxtWatchContext.Consumer>
      {value => {
        const {isDarkMode} = value

        return (
          <SidebarContainer isDarkMode={isDarkMode}>
            <NavLinksContainer>
              <NavListItem>
                <Link to="/" style={{textDecoration: 'none'}}>
                  <NavLinkItem
                    isDarkMode={isDarkMode}
                    isActive={pathname === '/'}
                  >
                    <AiFillHome
                      size={20}
                      color={pathname === '/' ? '#ff0000' : '#606060'}
                    />
                    <NavLinkText
                      isDarkMode={isDarkMode}
                      isActive={pathname === '/'}
                    >
                      Home
                    </NavLinkText>
                  </NavLinkItem>
                </Link>
              </NavListItem>

              <NavListItem>
                <Link to="/trending" style={{textDecoration: 'none'}}>
                  <NavLinkItem
                    isDarkMode={isDarkMode}
                    isActive={pathname === '/trending'}
                  >
                    <HiFire
                      size={20}
                      color={pathname === '/trending' ? '#ff0000' : '#606060'}
                    />
                    <NavLinkText
                      isDarkMode={isDarkMode}
                      isActive={pathname === '/trending'}
                    >
                      Trending
                    </NavLinkText>
                  </NavLinkItem>
                </Link>
              </NavListItem>

              <NavListItem>
                <Link to="/gaming" style={{textDecoration: 'none'}}>
                  <NavLinkItem
                    isDarkMode={isDarkMode}
                    isActive={pathname === '/gaming'}
                  >
                    <SiYoutubegaming
                      size={20}
                      color={pathname === '/gaming' ? '#ff0000' : '#606060'}
                    />
                    <NavLinkText
                      isDarkMode={isDarkMode}
                      isActive={pathname === '/gaming'}
                    >
                      Gaming
                    </NavLinkText>
                  </NavLinkItem>
                </Link>
              </NavListItem>

              <NavListItem>
                <Link to="/saved-videos" style={{textDecoration: 'none'}}>
                  <NavLinkItem
                    isDarkMode={isDarkMode}
                    isActive={pathname === '/saved-videos'}
                  >
                    <MdPlaylistAdd
                      size={20}
                      color={
                        pathname === '/saved-videos' ? '#ff0000' : '#606060'
                      }
                    />
                    <NavLinkText
                      isDarkMode={isDarkMode}
                      isActive={pathname === '/saved-videos'}
                    >
                      Saved Videos
                    </NavLinkText>
                  </NavLinkItem>
                </Link>
              </NavListItem>
            </NavLinksContainer>

            <FooterContainer>
              <ContactUsHeading isDarkMode={isDarkMode}>
                CONTACT US
              </ContactUsHeading>
              <SocialIconsWrapper>
                <SocialImage
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                  alt="facebook logo"
                />
                <SocialImage
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                  alt="twitter logo"
                />
                <SocialImage
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                  alt="linked in logo"
                />
              </SocialIconsWrapper>
              <FooterText isDarkMode={isDarkMode}>
                Enjoy! Now to see your channels and recommendations!
              </FooterText>
            </FooterContainer>
          </SidebarContainer>
        )
      }}
    </NxtWatchContext.Consumer>
  )
}

export default withRouter(SideBar)
