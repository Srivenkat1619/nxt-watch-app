import {CgPlayListAdd} from 'react-icons/cg'

import Header from '../Header'
import SideBar from '../SideBar'
import TrendingVideosList from '../TrendingVideosList'
import NxtWatchContext from '../../context/NxtWatchContext'

import {
  HomeBgContainer,
  HomeBodyWrapper,
  ContentDisplayArea,
  TrendingBannerContainer,
  IconContainer,
  TrendingHeading,
  NoSavedVideosContainer,
  NoSavedVideosImage,
  NoSavedVideosHeading,
  NoSavedVideosDescription,
} from './styledComponents'

const SavedVideos = () => (
  <NxtWatchContext.Consumer>
    {value => {
      const {isDarkMode, savedVideos} = value

      const renderSavedVideosView = () => (
        <>
          <TrendingBannerContainer data-testid="banner" isDarkMode={isDarkMode}>
            <IconContainer isDarkMode={isDarkMode}>
              <CgPlayListAdd size={35} color="#ff0000" />
            </IconContainer>
            <TrendingHeading isDarkMode={isDarkMode}>
              Saved Videos
            </TrendingHeading>
          </TrendingBannerContainer>

          <TrendingVideosList
            trendingVideosList={savedVideos}
            isDarkMode={isDarkMode}
          />
        </>
      )

      const renderEmptyView = () => (
        <NoSavedVideosContainer isDarkMode={isDarkMode}>
          <NoSavedVideosImage
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
            alt="no saved videos"
          />
          <NoSavedVideosHeading isDarkMode={isDarkMode}>
            No saved videos found
          </NoSavedVideosHeading>
          <NoSavedVideosDescription isDarkMode={isDarkMode}>
            You can save your videos while watching them
          </NoSavedVideosDescription>
        </NoSavedVideosContainer>
      )

      return (
        <HomeBgContainer data-testid="savedVideos" isDarkMode={isDarkMode}>
          <Header />
          <HomeBodyWrapper>
            <SideBar />
            <ContentDisplayArea isDarkMode={isDarkMode}>
              {savedVideos.length > 0
                ? renderSavedVideosView()
                : renderEmptyView()}
            </ContentDisplayArea>
          </HomeBodyWrapper>
        </HomeBgContainer>
      )
    }}
  </NxtWatchContext.Consumer>
)

export default SavedVideos
