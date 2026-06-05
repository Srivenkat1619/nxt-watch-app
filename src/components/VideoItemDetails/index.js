import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import Header from '../Header'
import SideBar from '../SideBar'
import FailureView from '../FailureView'
import RenderVideoPlayerAndDetails from '../RenderVideoPlayerAndDetails'
import NxtWatchContext from '../../context/NxtWatchContext'

import {
  LoaderContainer,
  ContentDisplayArea,
  VideoDetailsBgContainer,
  VideoDetailsBodyWrapper,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}

class VideoItemDetails extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    videoDetails: {},
    isLiked: false,
    isDisliked: false,
  }

  componentDidMount = () => {
    this.getVideoDetails()
  }

  getVideoDetails = async () => {
    this.setState({
      apiStatus: apiStatusConstants.loading,
    })

    const {match} = this.props
    const {params} = match
    const {id} = params

    const jwtToken = Cookies.get('jwt_token')

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const url = `https://apis.ccbp.in/videos/${id}`

    const response = await fetch(url, options)

    const data = await response.json()

    if (response.ok === true) {
      const updatedData = {
        id: data.video_details.id,
        title: data.video_details.title,
        videoUrl: data.video_details.video_url,
        thumbnailUrl: data.video_details.thumbnail_url,
        viewCount: data.video_details.view_count,
        publishedAt: data.video_details.published_at,
        description: data.video_details.description,
        channel: {
          name: data.video_details.channel.name,
          profileImageUrl: data.video_details.channel.profile_image_url,
          subscriberCount: data.video_details.channel.subscriber_count,
        },
      }
      this.setState({
        videoDetails: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onClickLike = () => {
    this.setState(prevState => ({
      isLiked: !prevState.isLiked,
      isDisliked: false,
    }))
  }

  onClickDislike = () => {
    this.setState(prevState => ({
      isDisliked: !prevState.isDisliked,
      isLiked: false,
    }))
  }

  renderViews = isDarkMode => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderVideoDetailsView()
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
            onRetry={this.getVideoDetails}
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

  renderVideoDetailsView = () => {
    const {videoDetails, isLiked, isDisliked} = this.state

    return (
      <RenderVideoPlayerAndDetails
        videoDetails={videoDetails}
        isLiked={isLiked}
        isDisliked={isDisliked}
        onClickLike={this.onClickLike}
        onClickDislike={this.onClickDislike}
      />
    )
  }

  render() {
    return (
      <NxtWatchContext.Consumer>
        {value => {
          const {isDarkMode} = value
          return (
            <VideoDetailsBgContainer
              data-testid="videoItemDetails"
              isDarkMode={isDarkMode}
            >
              <Header />
              <VideoDetailsBodyWrapper>
                <SideBar />
                <ContentDisplayArea isDarkMode={isDarkMode}>
                  {this.renderViews(isDarkMode)}
                </ContentDisplayArea>
              </VideoDetailsBodyWrapper>
            </VideoDetailsBgContainer>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}

export default VideoItemDetails
