import {Link} from 'react-router-dom'

import {
  VideosGridList,
  VideoListItem,
  ThumbnailImage,
  VideoDetailsContainer,
  ChannelProfileImage,
  TextMetadataContainer,
  VideoTitleText,
  ChannelNameText,
  MetaStatsText,
} from './styledComponents'

const HomeVideosList = props => {
  const {videosList, isDarkMode} = props

  return (
    <VideosGridList>
      {videosList.map(eachVideo => (
        <VideoListItem key={eachVideo.id}>
          <Link
            to={`/videos/${eachVideo.id}`}
            style={{
              textDecoration: 'none',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <ThumbnailImage
              src={eachVideo.thumbnailUrl}
              alt="video thumbnail"
            />
            <VideoDetailsContainer>
              <ChannelProfileImage
                src={eachVideo.channel.profileImageUrl}
                alt="channel logo"
              />
              <TextMetadataContainer>
                <VideoTitleText isDarkMode={isDarkMode}>
                  {eachVideo.title}
                </VideoTitleText>
                <ChannelNameText>{eachVideo.channel.name}</ChannelNameText>
                <MetaStatsText>
                  {eachVideo.viewCount} views • {eachVideo.publishedAt}
                </MetaStatsText>
              </TextMetadataContainer>
            </VideoDetailsContainer>
          </Link>
        </VideoListItem>
      ))}
    </VideosGridList>
  )
}

export default HomeVideosList
