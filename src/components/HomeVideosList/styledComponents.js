import styled from 'styled-components'

export const VideosGridList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  padding: 0;
  margin: 24px;
  list-style-type: none;
  gap: 20px;

  @media (max-width: 576px) {
    margin: 10px 0px;
    gap: 0px;
  }
`

export const VideoListItem = styled.li`
  width: 100%;
  background-color: transparent;
  display: flex;
  flex-direction: column;
  margin-bottom: 24px;

  @media (min-width: 576px) and (max-width: 767px) {
    width: 47%;
  }

  @media (min-width: 768px) {
    width: 30%;
    max-width: 320px;
  }
`

export const ThumbnailImage = styled.img`
  width: 100%;
  border-radius: 4px;

  @media (max-width: 576px) {
    border-radius: 0px;
  }
`

export const VideoDetailsContainer = styled.div`
  display: flex;
  gap: 12px;
  padding: 12px;

  @media (min-width: 576px) {
    padding: 12px 0px;
  }
`

export const ChannelProfileImage = styled.img`
  width: 36px;
  height: 36px;
  border-radius: 50%;
`

export const TextMetadataContainer = styled.div`
  display: flex;
  flex-direction: column;
`

export const VideoTitleText = styled.p`
  font-size: 14px;
  font-weight: 500;
  line-height: 1.4;
  margin: 0 0 8px 0;
  color: ${props => (props.isDarkMode ? '#ffffff' : '#1e293b')};
  font-family: 'Roboto';
`

export const ChannelNameText = styled.p`
  font-size: 13px;
  color: #475569;
  margin: 0 0 4px 0;
  font-family: 'Roboto';

  @media (max-width: 576px) {
    display: inline;
    margin-right: 8px;
  }
`

export const MetaStatsText = styled.p`
  font-size: 12px;
  color: #64748b;
  margin: 0;
  font-family: 'Roboto';

  @media (max-width: 576px) {
    display: inline;
  }
`
