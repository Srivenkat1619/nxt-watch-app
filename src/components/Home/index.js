import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'

import {IoMdClose} from 'react-icons/io'
import {BsSearch} from 'react-icons/bs'

import NxtWatchContext from '../../context/NxtWatchContext'
import Header from '../Header'
import SideBar from '../SideBar'
import HomeVideosList from '../HomeVideosList'
import FailureView from '../FailureView'

import {
  HomeBgContainer,
  HomeBodyWrapper,
  ContentDisplayArea,
  PremiumBannerContainer,
  BannerTextContent,
  BannerLogo,
  BannerDescription,
  GetItNowButton,
  CloseBannerButton,
  SearchInputContainer,
  SearchInputField,
  SearchIconClickButton,
  LoaderContainer,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}

class Home extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    showBanner: true,
    searchInput: '',
    videosList: [],
  }

  componentDidMount = () => {
    this.getVideos()
  }

  getVideos = async () => {
    const {searchInput} = this.state
    this.setState({apiStatus: apiStatusConstants.loading})

    const jwtToken = Cookies.get('jwt_token')

    const url = `https://apis.ccbp.in/videos/all?search=${searchInput}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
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
        videosList: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onClickSearchIcon = () => {
    this.getVideos()
  }

  onCloseBanner = () => {
    this.setState({showBanner: false})
  }

  onChangeInput = event => {
    this.setState({searchInput: event.target.value})
  }

  renderVideosView = isDarkMode => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderVideosList(isDarkMode)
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
            onRetry={this.getVideos}
          />
        )
      case apiStatusConstants.loading:
        return (
          <LoaderContainer data-testid="loader">
            <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
          </LoaderContainer>
        )
      default:
        return null
    }
  }

  renderVideosList = isDarkMode => {
    const {videosList} = this.state

    if (videosList.length === 0) {
      return (
        <FailureView
          isDarkMode={isDarkMode}
          imageUrl="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
          altText="no videos"
          heading="No Search results found"
          description="Try different key words or remove search filter"
          onRetry={this.getVideos}
        />
      )
    }

    return <HomeVideosList videosList={videosList} isDarkMode={isDarkMode} />
  }

  renderBanner = () => (
    <PremiumBannerContainer data-testid="banner">
      <BannerTextContent>
        <BannerLogo
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
          alt="nxt watch logo"
        />
        <BannerDescription>
          Buy Nxt Watch Premium Prepaid Plans With Digital Wallet
        </BannerDescription>
        <GetItNowButton type="button">GET IT NOW</GetItNowButton>
      </BannerTextContent>
      <CloseBannerButton
        type="button"
        data-testid="close"
        onClick={this.onCloseBanner}
      >
        <IoMdClose size={20} />
      </CloseBannerButton>
    </PremiumBannerContainer>
  )

  render() {
    const {showBanner, searchInput} = this.state

    return (
      <NxtWatchContext.Consumer>
        {value => {
          const {isDarkMode} = value

          return (
            <HomeBgContainer data-testid="home" isDarkMode={isDarkMode}>
              <Header />
              <HomeBodyWrapper>
                <SideBar />
                <ContentDisplayArea isDarkMode={isDarkMode}>
                  {showBanner && this.renderBanner()}
                  <SearchInputContainer isDarkMode={isDarkMode}>
                    <SearchInputField
                      value={searchInput}
                      type="search"
                      onChange={this.onChangeInput}
                      placeholder="Search"
                      isDarkMode={isDarkMode}
                    />
                    <SearchIconClickButton
                      type="button"
                      data-testid="searchButton"
                      onClick={this.onClickSearchIcon}
                      isDarkMode={isDarkMode}
                    >
                      <BsSearch
                        size={14}
                        color={isDarkMode ? '#909090' : '#606060'}
                      />
                    </SearchIconClickButton>
                  </SearchInputContainer>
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
export default Home
