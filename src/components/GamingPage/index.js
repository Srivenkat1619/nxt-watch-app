import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {SiYoutubegaming} from 'react-icons/si'

import Header from '../Header'
import SideBar from '../SideBar'
import FailureView from '../FailureView'
import GamingVideosList from '../GamingVideosList'
import NxtWatchContext from '../../context/NxtWatchContext'

import {
  HomeBgContainer,
  HomeBodyWrapper,
  ContentDisplayArea,
  LoaderContainer,
  TrendingBannerContainer,
  IconContainer,
  TrendingHeading,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}

class GamingPage extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    gamingVideosList: [],
  }

  componentDidMount = () => {
    this.getGamingVideos()
  }

  getGamingVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.loading})

    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/videos/gaming`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    try {
      const response = await fetch(url, options)
      const data = await response.json()
      if (response.ok === true) {
        const updatedData = data.videos.map(eachVideo => ({
          id: eachVideo.id,
          title: eachVideo.title,
          thumbnailUrl: eachVideo.thumbnail_url,
          viewCount: eachVideo.view_count,
        }))
        this.setState({
          gamingVideosList: updatedData,
          apiStatus: apiStatusConstants.success,
        })
      } else {
        this.setState({apiStatus: apiStatusConstants.failure})
      }
    } catch {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderGamingVideosView = isDarkMode => {
    const {gamingVideosList} = this.state

    if (gamingVideosList.length === 0) {
      return (
        <FailureView
          isDarkMode={isDarkMode}
          imageUrl="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
          altText="no videos"
          heading="No Search Results Found"
          description="Try different key words or remove search filter"
          onRetry={this.getGamingVideos}
        />
      )
    }

    return (
      <GamingVideosList
        gamingVideosList={gamingVideosList}
        isDarkMode={isDarkMode}
      />
    )
  }

  renderVideosView = isDarkMode => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderGamingVideosView(isDarkMode)
      case apiStatusConstants.failure:
        return (
          <FailureView
            imageUrl={
              isDarkMode
                ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
                : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
            }
            altText="failure view"
            heading="Oops! Something Went Wrong"
            description="We are having some trouble to complete your request. Please try again."
            onRetry={this.getGamingVideos} // Fixed method reference
          />
        )
      case apiStatusConstants.loading:
        return (
          <LoaderContainer data-testid="loader">
            <Loader type="ThreeDots" color="#ff0000" height="50" width="50" />
          </LoaderContainer>
        )
      default:
        return null
    }
  }

  renderGamingBanner = isDarkMode => (
    <TrendingBannerContainer data-testid="banner" isDarkMode={isDarkMode}>
      <IconContainer isDarkMode={isDarkMode}>
        <SiYoutubegaming size={30} color="#ff0000" />
      </IconContainer>
      <TrendingHeading isDarkMode={isDarkMode}>Gaming</TrendingHeading>
    </TrendingBannerContainer>
  )

  render() {
    return (
      <NxtWatchContext.Consumer>
        {value => {
          const {isDarkMode} = value

          return (
            <HomeBgContainer data-testid="gaming" isDarkMode={isDarkMode}>
              <Header />
              <HomeBodyWrapper>
                <SideBar />
                <ContentDisplayArea isDarkMode={isDarkMode}>
                  {this.renderGamingBanner(isDarkMode)}
                  {this.renderVideosView(isDarkMode)}
                </ContentDisplayArea>
              </HomeBodyWrapper>
            </HomeBgContainer>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}

export default GamingPage
