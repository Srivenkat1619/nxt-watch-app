import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import NxtWatchContext from '../../context/NxtWatchContext'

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
        const {username, password, showSubmitError, errorMsg, showPassword} =
          this.state
        const imageUrl = isDarkMode
          ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
          : '  https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

        return (
          <div>
            <div>
              <div>
                <img src={imageUrl} alt="website logo" />
              </div>
              <form onSubmit={this.onClickSubmit}>
                <div>
                  <label htmlFor="username">USERNAME</label>
                  <input
                    id="username"
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={this.onUsernameInput}
                  />
                </div>
                <div>
                  <label htmlFor="password">PASSWORD</label>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    value={password}
                    onChange={this.onPasswordInput}
                  />
                </div>
                <div>
                  <input
                    id="showPassword"
                    type="checkbox"
                    checked={showPassword}
                    onChange={this.onToggleShowPassword}
                  />
                  <label htmlFor="showPassword">Show Password</label>
                </div>
                <button type="submit">Submit</button>
                {showSubmitError && <p>{errorMsg}</p>}
              </form>
            </div>
          </div>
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
