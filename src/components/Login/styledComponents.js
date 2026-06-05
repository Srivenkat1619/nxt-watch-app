import styled from 'styled-components'

export const LoginBgContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: ${props => (props.isDarkMode ? '#181818' : '#f9f9f9')};
  font-family: 'Roboto';
`

export const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  padding: 40px;
  width: 100%;
  max-width: 450px;
  background-color: ${props => (props.isDarkMode ? '#0f0f0f' : '#ffffff')};
  border-radius: 8px;
  box-shadow: 0px 8px 40px rgba(0, 0, 0, 0.1);
`

export const LogoImage = styled.img`
  width: 180px;
  align-self: center;
  margin-bottom: 30px;
`

export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 20px;
`

export const Label = styled.label`
  font-size: 12px;
  font-weight: bold;
  margin-bottom: 6px;
  color: ${props => (props.isDarkMode ? '#ffffff' : '#7e858e')};
`

export const Input = styled.input`
  height: 40px;
  padding: 8px 16px;
  font-size: 14px;
  border: 1px solid ${props => (props.isDarkMode ? '#424242' : '#cbd5e1')};
  background-color: transparent;
  color: ${props => (props.isDarkMode ? '#ffffff' : '#000000')};
  border-radius: 4px;
  outline: none;
`

export const CheckboxContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 24px;
`

export const CheckboxLabel = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: ${props => (props.isDarkMode ? '#ffffff' : '#0f0f0f')};
  cursor: pointer;
`

export const SubmitButton = styled.button`
  height: 40px;
  background-color: #3b82f6;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  outline: none;
`

export const ErrorMessage = styled.p`
  color: #ff0b37;
  font-size: 12px;
  margin-top: 8px;
`
