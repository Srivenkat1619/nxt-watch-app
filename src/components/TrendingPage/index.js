import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {HiFire} from 'react-icons/hi'

import Header from '../Header'
import SideBar from '../SideBar'
import FailureView from '../FailureView'
import TrendingVideosList from '../TrendingVideosList'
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

class TrendingPage extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    trendingVideosList: [],
  }

  componentDidMount = () => {
    this.getTrendingVideos()
  }

  getTrendingVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.loading})

    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/videos/trending`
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
          publishedAt: eachVideo.published_at,
          channel: {
            name: eachVideo.channel.name,
            profileImageUrl: eachVideo.channel.profile_image_url,
          },
        }))
        this.setState({
          trendingVideosList: updatedData,
          apiStatus: apiStatusConstants.success,
        })
      } else {
        this.setState({apiStatus: apiStatusConstants.failure})
      }
    } catch {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderTrendingVideosView = isDarkMode => {
    const {trendingVideosList} = this.state

    if (trendingVideosList.length === 0) {
      return (
        <FailureView
          imageUrl="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
          altText="no videos"
          heading="No Search Results Found"
          description="Try different key words or remove search filter"
          onRetry={this.getTrendingVideos}
        />
      )
    }

    return (
      <TrendingVideosList
        trendingVideosList={trendingVideosList}
        isDarkMode={isDarkMode}
      />
    )
  }

  renderVideosView = isDarkMode => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderTrendingVideosView(isDarkMode)
      case apiStatusConstants.failure:
        return (
          <FailureView
            isDarkMode={isDarkMode}
            imageUrl={
              isDarkMode
                ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
                : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
            }
            altText="failure view"
            heading="Oops! Something Went Wrong"
            description="We are having some trouble to complete your request. Please try again."
            onRetry={this.getTrendingVideos}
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

  renderTrendingBanner = isDarkMode => (
    <TrendingBannerContainer data-testid="banner" isDarkMode={isDarkMode}>
      <IconContainer isDarkMode={isDarkMode}>
        <HiFire size={30} color="#ff0000" />
      </IconContainer>
      <TrendingHeading isDarkMode={isDarkMode}>Trending</TrendingHeading>
    </TrendingBannerContainer>
  )

  render() {
    return (
      <NxtWatchContext.Consumer>
        {value => {
          const {isDarkMode} = value

          return (
            <HomeBgContainer data-testid="trending" isDarkMode={isDarkMode}>
              <Header />
              <HomeBodyWrapper>
                <SideBar />
                <ContentDisplayArea isDarkMode={isDarkMode}>
                  {this.renderTrendingBanner(isDarkMode)}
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

export default TrendingPage
