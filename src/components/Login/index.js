import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'

import NxtWatchContext from '../../context/NxtWatchContext'

import {
  LoginBgContainer,
  FormContainer,
  LogoImage,
  InputContainer,
  Label,
  Input,
  CheckboxContainer,
  CheckboxLabel,
  SubmitButton,
  ErrorMessage,
} from './styledComponents'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showSubmitError: false,
    showPassword: false,
    errorMsg: '',
  }

  onSuccess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30})

    history.replace('/')
  }

  onFailure = errorMsg => {
    this.setState({showSubmitError: true, errorMsg})
  }

  onClickSubmit = async event => {
    event.preventDefault()
    const {username, password} = this.state

    const url = 'https://apis.ccbp.in/login'
    const userDetails = {username, password}

    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok === true) {
      this.onSuccess(data.jwt_token)
    } else {
      this.onFailure(data.error_msg)
    }
  }

  onUsernameInput = event => {
    this.setState({username: event.target.value})
  }

  onPasswordInput = event => {
    this.setState({password: event.target.value})
  }

  onToggleShowPassword = () => {
    this.setState(prevState => ({showPassword: !prevState.showPassword}))
  }

  renderLoginPage = () => (
    <NxtWatchContext.Consumer>
      {value => {
        const {isDarkMode} = value
        const {
          username,
          password,
          showSubmitError,
          errorMsg,
          showPassword,
        } = this.state
        const imageUrl = isDarkMode
          ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
          : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

        return (
          <LoginBgContainer isDarkMode={isDarkMode}>
            <FormContainer
              isDarkMode={isDarkMode}
              onSubmit={this.onClickSubmit}
            >
              <LogoImage src={imageUrl} alt="website logo" />
              <InputContainer isDarkMode={isDarkMode}>
                <Label htmlFor="username" isDarkMode={isDarkMode}>
                  USERNAME
                </Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={this.onUsernameInput}
                  isDarkMode={isDarkMode}
                />
              </InputContainer>
              <InputContainer isDarkMode={isDarkMode}>
                <Label htmlFor="password" isDarkMode={isDarkMode}>
                  PASSWORD
                </Label>
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={password}
                  onChange={this.onPasswordInput}
                  isDarkMode={isDarkMode}
                />
              </InputContainer>
              <CheckboxContainer>
                <input
                  id="showPassword"
                  type="checkbox"
                  checked={showPassword}
                  onChange={this.onToggleShowPassword}
                />
                <CheckboxLabel htmlFor="showPassword" isDarkMode={isDarkMode}>
                  Show Password
                </CheckboxLabel>
              </CheckboxContainer>
              <SubmitButton type="submit">Login</SubmitButton>
              {showSubmitError && <ErrorMessage>{errorMsg}</ErrorMessage>}
            </FormContainer>
          </LoginBgContainer>
        )
      }}
    </NxtWatchContext.Consumer>
  )

  render() {
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return this.renderLoginPage()
  }
}

export default Login
