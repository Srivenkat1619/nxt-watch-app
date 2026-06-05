import styled from 'styled-components'

export const TrendingListContainer = styled.ul`
  list-style-type: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  padding: 24px 40px;
  gap: 32px;

  @media (max-width: 576px) {
    padding: 0;
    gap: 0;
  }
`

export const TrendingListItem = styled.li`
  display: flex;
  flex-direction: row;
  width: 100%;

  @media (max-width: 576px) {
    flex-direction: column;
    margin-bottom: 24px;
  }
`

export const TrendingThumbnail = styled.img`
  width: 40%;
  max-width: 350px;
  border-radius: 8px;
  flex-shrink: 0;

  @media (max-width: 576px) {
    width: 100%;
    max-width: 100%;
    border-radius: 0;
  }
`

export const TrendingDetailsContainer = styled.div`
  display: flex;
  padding: 0 16px;
  gap: 16px;
  width: 60%;

  @media (max-width: 576px) {
    width: 100%;
    padding: 12px;
  }
`

export const TrendingProfileImage = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: none;

  @media (max-width: 576px) {
    display: block;
  }
`

export const TrendingTextContainer = styled.div`
  display: flex;
  flex-direction: column;
`

export const TrendingTitle = styled.p`
  font-family: 'Roboto';
  font-size: 20px;
  font-weight: 500;
  color: ${props => (props.isDarkMode ? '#ffffff' : '#1e293b')};
  margin: 0 0 8px 0;
  line-height: 1.4;

  @media (max-width: 576px) {
    font-size: 15px;
  }
`

export const TrendingChannelName = styled.p`
  font-family: 'Roboto';
  font-size: 14px;
  color: #64748b;
  margin: 0 0 8px 0;

  @media (max-width: 576px) {
    display: inline;
    margin-right: 8px;
  }
`

export const TrendingViewsAndDate = styled.p`
  font-family: 'Roboto';
  font-size: 14px;
  color: #64748b;
  margin: 0;

  @media (max-width: 576px) {
    display: inline;
  }
`
