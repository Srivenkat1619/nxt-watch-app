import {withRouter, Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import {FaMoon} from 'react-icons/fa'
import {FiSun} from 'react-icons/fi'
import NxtWatchContext from '../../context/NxtWatchContext'

const Header = props => (
  <NxtWatchContext.Consumer>
    {value => {
      const {isDarkMode, toggleTheme} = value

      const logoImg = isDarkMode
        ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

      const themeImageUrl = isDarkMode ? '' : ''

      const onClickLogout = () => {
        Cookies.remove('jwt_token')
        const {history} = props
        history.replace('/login')
      }

      return (
        <nav>
          <div>
            <Link to='/'>
              <img src={logoImg} alt='website logo' className='logo' />
            </Link>
          </div>
          <div>
            <button type='button' data-testid='theme' onClick={toggleTheme}>
              {isDarkMode ? (
                <FiSun color='#ffffff' size={25} />
              ) : (
                <FaMoon size={25} />
              )}
            </button>
          </div>
        </nav>
      )
    }}
  </NxtWatchContext.Consumer>
)

export default withRouter(Header)
