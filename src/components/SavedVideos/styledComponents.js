import styled from 'styled-components'

export const HomeBgContainer = styled.div`
  background-color: ${props => (props.isDarkMode ? '#0f0f0f' : '#f9f9f9')};
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`

export const HomeBodyWrapper = styled.div`
  display: flex;
  flex-grow: 1;
`

export const ContentDisplayArea = styled.div`
  background-color: ${props => (props.isDarkMode ? '#0f0f0f' : '#f9f9f9')};
  flex-grow: 1;
  height: 90vh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`

export const LoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 50vh;
`

export const TrendingBannerContainer = styled.div`
  display: flex;
  align-items: center;
  padding: 24px 40px;
  background-color: ${props => (props.isDarkMode ? '#181818' : '#ebebeb')};
  width: 100%;

  @media (max-width: 576px) {
    padding: 20px;
  }
`

export const IconContainer = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${props => (props.isDarkMode ? '#000000' : '#d7dfe9')};
  margin-right: 20px;

  @media (max-width: 576px) {
    width: 60px;
    height: 60px;
    margin-right: 16px;
  }
`

export const TrendingHeading = styled.h1`
  font-size: 32px;
  font-weight: bold;
  color: ${props => (props.isDarkMode ? '#ffffff' : '#1e293b')};
  font-family: 'Roboto';
  margin: 0;

  @media (max-width: 576px) {
    font-size: 24px;
  }
`
export const NoSavedVideosContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  width: 100%;
  text-align: center;
  padding: 20px;
`

export const NoSavedVideosImage = styled.img`
  width: 100%;
  max-width: 450px;
  margin-bottom: 24px;
`

export const NoSavedVideosHeading = styled.h1`
  font-size: 24px;
  font-weight: bold;
  color: ${props => (props.isDarkMode ? '#ffffff' : '#1e293b')};
  font-family: 'Roboto';
  margin-bottom: 12px;
`

export const NoSavedVideosDescription = styled.p`
  font-size: 16px;
  color: ${props => (props.isDarkMode ? '#94a3b8' : '#64748b')};
  font-family: 'Roboto';
  margin: 0;
`
