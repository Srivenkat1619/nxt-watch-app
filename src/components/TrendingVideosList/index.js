import {Link} from 'react-router-dom'
import {
  TrendingListContainer,
  TrendingListItem,
  TrendingThumbnail,
  TrendingDetailsContainer,
  TrendingProfileImage,
  TrendingTextContainer,
  TrendingTitle,
  TrendingChannelName,
  TrendingViewsAndDate,
} from './styledComponents'

const TrendingVideosList = props => {
  const {trendingVideosList, isDarkMode} = props

  return (
    <TrendingListContainer>
      {trendingVideosList.map(eachVideo => (
        <TrendingListItem key={eachVideo.id}>
          <Link
            to={`/videos/${eachVideo.id}`}
            style={{
              textDecoration: 'none',
              display: 'flex',
              width: '100%',
              flexDirection: 'inherit',
            }}
          >
            <TrendingThumbnail
              src={eachVideo.thumbnailUrl}
              alt="video thumbnail"
            />
            <TrendingDetailsContainer>
              <TrendingProfileImage
                src={eachVideo.channel.profileImageUrl}
                alt="channel logo"
              />
              <TrendingTextContainer>
                <TrendingTitle isDarkMode={isDarkMode}>
                  {eachVideo.title}
                </TrendingTitle>
                <TrendingChannelName>
                  {eachVideo.channel.name}
                </TrendingChannelName>
                <TrendingViewsAndDate>
                  {eachVideo.viewCount} views • {eachVideo.publishedAt}
                </TrendingViewsAndDate>
              </TrendingTextContainer>
            </TrendingDetailsContainer>
          </Link>
        </TrendingListItem>
      ))}
    </TrendingListContainer>
  )
}

export default TrendingVideosList
