"use client"
import { store } from '@/Redux'
import React from 'react'
import { Provider } from 'react-redux'
import persistStore from 'redux-persist/es/persistStore'
import { PersistGate } from 'redux-persist/integration/react'

let persistor = persistStore(store)
const ReduxProvider = ({children}: {children :React.ReactNode}) => {
  return (
    <div>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
           {children}
        </PersistGate>
            
      </Provider>
    </div>
  )
}

export default ReduxProvider
