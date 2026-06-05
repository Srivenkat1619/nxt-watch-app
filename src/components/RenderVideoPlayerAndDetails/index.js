import ReactPlayer from 'react-player'
import {BiLike, BiDislike, BiListPlus} from 'react-icons/bi'
import NxtWatchContext from '../../context/NxtWatchContext'

import {
  VideoPlayerWrapper,
  VideoTitle,
  VideoDetailsAndActions,
  VideoViewsAndDate,
  ActionsContainer,
  ActionButton,
  HorizontalLine,
  ChannelDetailsContainer,
  ChannelLogo,
  ChannelTextContainer,
  ChannelName,
  ChannelSubscribers,
  VideoDescription,
} from './styledComponents'

const RenderVideoPlayerAndDetails = props => {
  const {videoDetails, isLiked, isDisliked, onClickLike, onClickDislike} = props

  return (
    <NxtWatchContext.Consumer>
      {value => {
        const {isDarkMode, savedVideos, saveVideo} = value

        const onSaveClick = () => {
          saveVideo(videoDetails)
        }

        const isSaved = savedVideos.some(each => each.id === videoDetails.id)

        return (
          <div>
            <VideoPlayerWrapper>
              <ReactPlayer
                url={videoDetails.videoUrl}
                controls
                width="100%"
                height="100%"
              />
            </VideoPlayerWrapper>
            <VideoTitle isDarkMode={isDarkMode}>
              {videoDetails.title}
            </VideoTitle>
            <VideoDetailsAndActions>
              <VideoViewsAndDate>
                {videoDetails.viewCount} views • {videoDetails.publishedAt}
              </VideoViewsAndDate>

              <ActionsContainer>
                <ActionButton
                  type="button"
                  isActive={isLiked}
                  onClick={onClickLike}
                >
                  <BiLike size={20} />
                  Like
                </ActionButton>

                <ActionButton
                  type="button"
                  isActive={isDisliked}
                  onClick={onClickDislike}
                >
                  <BiDislike size={20} />
                  Dislike
                </ActionButton>

                <ActionButton
                  type="button"
                  isActive={isSaved}
                  onClick={onSaveClick}
                >
                  <BiListPlus size={20} />
                  {isSaved ? 'Saved' : 'Save'}
                </ActionButton>
              </ActionsContainer>
            </VideoDetailsAndActions>

            <HorizontalLine isDarkMode={isDarkMode} />

            <ChannelDetailsContainer>
              <ChannelLogo
                src={videoDetails.channel.profileImageUrl}
                alt="channel logo"
              />
              <ChannelTextContainer>
                <ChannelName isDarkMode={isDarkMode}>
                  {videoDetails.channel.name}
                </ChannelName>
                <ChannelSubscribers>
                  {videoDetails.channel.subscriberCount} subscribers
                </ChannelSubscribers>
                <VideoDescription isDarkMode={isDarkMode}>
                  {videoDetails.description}
                </VideoDescription>
              </ChannelTextContainer>
            </ChannelDetailsContainer>
          </div>
        )
      }}
    </NxtWatchContext.Consumer>
  )
}

export default RenderVideoPlayerAndDetails
