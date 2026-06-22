import styled from 'styled-components'

export const HomeBgContainer = styled.div`
  min-height: 100vh;
  background-color: ${props => (props.isDarkMode ? '#181818' : '#f9f9f9')};
  font-family: 'Roboto';
  overflow-x: hidden;
`

export const HomeBodyWrapper = styled.div`
  display: flex;
  width: 100%;
`

export const LoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 50vh;
  width: 100%;
`

export const ContentDisplayArea = styled.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  height: 90vh;
  background-color: ${props => (props.isDarkMode ? '#181818' : '#f9f9f9')};
`

export const PremiumBannerContainer = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  background-size: cover;
  display: flex;
  justify-content: space-between;
  padding: 24px;
  width: 100%;
  height: 200px;
  box-sizing: border-box;
`

export const BannerTextContent = styled.div`
  display: flex;
  flex-direction: column;
  max-width: 400px;
`

export const BannerLogo = styled.img`
  width: 140px;
  margin-bottom: 12px;
`

export const BannerDescription = styled.p`
  font-size: 16px;
  color: #231f20;
  margin-bottom: 20px;
  line-height: 1.5;
`

export const GetItNowButton = styled.button`
  background-color: transparent;
  border: 1px solid #231f20;
  color: #231f20;
  font-weight: bold;
  padding: 10px 16px;
  width: 130px;
  cursor: pointer;
`

export const CloseBannerButton = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
  align-self: flex-start;
`

export const SearchInputContainer = styled.div`
  display: flex;
  align-items: center;
  margin: 24px auto;
  border: 1px solid ${props => (props.isDarkMode ? '#424242' : '#cccccc')};
  width: 90%;
  max-width: 450px;
  background-color: ${props => (props.isDarkMode ? '#0f0f0f' : '#ffffff')};
  box-sizing: border-box;
`

export const SearchInputField = styled.input`
  flex-grow: 1;
  height: 36px;
  border: none;
  background: transparent;
  padding-left: 16px;
  color: ${props => (props.isDarkMode ? '#ffffff' : '#000000')};
  outline: none;
`

export const SearchIconClickButton = styled.button`
  width: 60px;
  height: 36px;
  background-color: ${props => (props.isDarkMode ? '#313131' : '#f4f4f4')};
  border: none;
  border-left: 1px solid ${props => (props.isDarkMode ? '#424242' : '#cccccc')};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
`
