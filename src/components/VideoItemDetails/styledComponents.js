import styled from 'styled-components'

export const VideoDetailsBgContainer = styled.div`
  background-color: ${props => (props.isDarkMode ? '#0f0f0f' : '#f9f9f9')};
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`

export const VideoDetailsBodyWrapper = styled.div`
  display: flex;
  flex-grow: 1;
  height: 90vh; /* Adjusts for the 10vh header */
`

export const ContentDisplayArea = styled.div`
  background-color: ${props => (props.isDarkMode ? '#0f0f0f' : '#f9f9f9')};
  flex-grow: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  width: 100%;
`

export const LoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  width: 100%;
`
