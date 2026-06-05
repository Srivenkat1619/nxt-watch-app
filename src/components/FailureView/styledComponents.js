import styled from 'styled-components'

export const FailureViewContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 40px 20px;
  width: 100%;
`

export const FailureImage = styled.img`
  width: 100%;
  max-width: 350px;
  margin-bottom: 24px;
`

export const FailureHeading = styled.h1`
  font-size: 20px;
  font-weight: 500;
  margin-bottom: 12px;
  font-family: 'Roboto'; /* Added */
  color: ${props => (props.isDarkMode ? '#ffffff' : '#1e293b')};
`

export const FailureDescription = styled.p`
  font-size: 16px;
  color: #64748b;
  margin-top: 0;
  margin-bottom: 24px;
  max-width: 400px;
  line-height: 1.5;
  font-family: 'Roboto';
`

export const RetryButton = styled.button`
  background-color: #4f46e5;
  color: #ffffff;
  border: none;
  font-family: 'Roboto';
  font-weight: 500;
  font-size: 14px;
  padding: 12px 24px;
  border-radius: 4px;
  cursor: pointer;
  outline: none;
`
