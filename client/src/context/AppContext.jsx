import React, { createContext } from 'react'

export const AppContext = createContext()

export const AppContextProvider = ({ children }) => {
  const value = {
    // add shared state or functions here
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}
