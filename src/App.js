import {Component} from 'react'
import {Switch, Route, Redirect} from 'react-router-dom'

import Home from './components/Home'
import Login from './components/Login'
import TrendingPage from './components/TrendingPage'
import GamingPage from './components/GamingPage'
import SavedVideos from './components/SavedVideos'
import VideoItemDetails from './components/VideoItemDetails'
import NotFoundPage from './components/NotFoundPage'

import ProtectedRoute from './components/ProtectedRoute'
import NxtWatchContext from './context/NxtWatchContext'

import './App.css'

class App extends Component {
  state = {
    isDarkMode: false,
    savedVideos: [],
  }

  saveVideo = videoDetails => {
    const {savedVideos} = this.state

    const isSaved = savedVideos.some(
      eachVideo => eachVideo.id === videoDetails.id,
    )

    if (isSaved) {
      const updatedSavedVideos = savedVideos.filter(
        eachVideo => eachVideo.id !== videoDetails.id,
      )

      this.setState({savedVideos: updatedSavedVideos})
    } else {
      this.setState({savedVideos: [...savedVideos, videoDetails]})
    }
  }

  toggleTheme = () => {
    this.setState(prevState => ({isDarkMode: !prevState.isDarkMode}))
  }

  render() {
    const {isDarkMode, savedVideos} = this.state
    return (
      <NxtWatchContext.Provider
        value={{
          isDarkMode,
          toggleTheme: this.toggleTheme,
          savedVideos,
          saveVideo: this.saveVideo,
        }}
      >
        <Switch>
          <Route exact path="/login" component={Login} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/trending" component={TrendingPage} />
          <ProtectedRoute exact path="/gaming" component={GamingPage} />
          <ProtectedRoute exact path="/saved-videos" component={SavedVideos} />
          <ProtectedRoute
            exact
            path="/videos/:id"
            component={VideoItemDetails}
          />
          <Route exact path="/not-found" component={NotFoundPage} />
          <Redirect to="/not-found" />
        </Switch>
      </NxtWatchContext.Provider>
    )
  }
}

export default App
