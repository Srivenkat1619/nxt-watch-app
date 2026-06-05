import React from 'react'

const NxtWatchContext = React.createContext({
  isDarkMode: false,
  savedVideos: [],
  toggleTheme: () => {},
  saveVideo: () => {},
})

export default NxtWatchContext
