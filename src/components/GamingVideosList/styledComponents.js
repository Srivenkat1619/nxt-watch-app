import styled from 'styled-components'

export const GamingListContainer = styled.ul`
  list-style-type: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  padding: 24px 40px;

  @media (max-width: 576px) {
    padding: 24px 20px;
  }
`

export const GamingListItem = styled.li`
  width: 31%; /* 3 items per row on desktop */
  margin-bottom: 40px;
  display: flex;
  flex-direction: column;

  @media (max-width: 576px) {
    width: 47%; /* 2 items per row on mobile */
    margin-bottom: 24px;
  }
`

export const GamingThumbnail = styled.img`
  width: 100%;
  border-radius: 8px;
  margin-bottom: 12px;
  flex-shrink: 0;
`

export const GamingTitle = styled.p`
  font-family: 'Roboto';
  font-size: 16px;
  font-weight: 500;
  color: ${props => (props.isDarkMode ? '#ffffff' : '#1e293b')};
  margin: 0 0 8px 0;
  line-height: 1.4;

  @media (max-width: 576px) {
    font-size: 14px;
  }
`

export const GamingViews = styled.p`
  font-family: 'Roboto';
  font-size: 14px;
  color: #64748b;
  margin: 0;

  @media (max-width: 576px) {
    font-size: 12px;
  }
`
