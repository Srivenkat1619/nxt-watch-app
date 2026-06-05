import {Link} from 'react-router-dom'
import {
  GamingListContainer,
  GamingListItem,
  GamingThumbnail,
  GamingTitle,
  GamingViews,
} from './styledComponents'

const GamingVideosList = props => {
  const {gamingVideosList, isDarkMode} = props

  return (
    <GamingListContainer>
      {gamingVideosList.map(eachVideo => (
        <GamingListItem key={eachVideo.id}>
          <Link
            to={`/videos/${eachVideo.id}`}
            style={{
              textDecoration: 'none',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <GamingThumbnail
              src={eachVideo.thumbnailUrl}
              alt="video thumbnail"
            />
            <GamingTitle isDarkMode={isDarkMode}>{eachVideo.title}</GamingTitle>
            <GamingViews>{eachVideo.viewCount} Watching Worldwide</GamingViews>
          </Link>
        </GamingListItem>
      ))}
    </GamingListContainer>
  )
}

export default GamingVideosList
