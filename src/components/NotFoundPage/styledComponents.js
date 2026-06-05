import styled from 'styled-components'

export const NotFoundBgContainer = styled.div`
  min-height: 100vh;
  background-color: ${props => (props.isDarkMode ? '#181818' : '#f9f9f9')};
  font-family: 'Roboto';
`

export const NotFoundBodyWrapper = styled.div`
  display: flex;
  width: 100%;
`

export const NotFoundContentArea = styled.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 90vh;
  background-color: ${props => (props.isDarkMode ? '#181818' : '#f9f9f9')};
  text-align: center;
  padding: 40px;
`

export const NotFoundImage = styled.img`
  width: 100%;
  max-width: 450px;
  margin-bottom: 32px;
`

export const NotFoundHeading = styled.h1`
  font-size: 32px;
  font-weight: 500;
  margin-bottom: 16px;
  color: ${props => (props.isDarkMode ? '#ffffff' : '#1e293b')};
`

export const NotFoundDescription = styled.p`
  font-size: 16px;
  color: #64748b;
  margin-top: 0;
  line-height: 1.5;
`
