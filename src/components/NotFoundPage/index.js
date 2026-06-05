import Header from '../Header'
import SideBar from '../SideBar'
import NxtWatchContext from '../../context/NxtWatchContext'

import {
  NotFoundBgContainer,
  NotFoundBodyWrapper,
  NotFoundContentArea,
  NotFoundImage,
  NotFoundHeading,
  NotFoundDescription,
} from './styledComponents'

const NotFoundPage = () => (
  <NxtWatchContext.Consumer>
    {value => {
      const {isDarkMode} = value

      const imageUrl = isDarkMode
        ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'

      return (
        <NotFoundBgContainer isDarkMode={isDarkMode}>
          <Header />
          <NotFoundBodyWrapper>
            <SideBar />
            <NotFoundContentArea isDarkMode={isDarkMode}>
              <NotFoundImage src={imageUrl} alt="not found" />

              <NotFoundHeading isDarkMode={isDarkMode}>
                Page Not Found
              </NotFoundHeading>

              <NotFoundDescription>
                We are sorry, the page you requested could not be found.
              </NotFoundDescription>
            </NotFoundContentArea>
          </NotFoundBodyWrapper>
        </NotFoundBgContainer>
      )
    }}
  </NxtWatchContext.Consumer>
)

export default NotFoundPage
