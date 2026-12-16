'use client'
import {  store } from '@/src/lib/store'
import { setupListeners } from '@reduxjs/toolkit/query'
import { ReactNode, useEffect,  useState } from 'react'
import { Provider } from 'react-redux'

const Providers = ({children}:{children:ReactNode}) => {

  const [appStore] = useState(() => store())

  useEffect(() => {
    const unsubscribe = setupListeners(appStore.dispatch)
    return unsubscribe
  }, [appStore])
  return (
    <Provider store={appStore}>
        {children}
    </Provider>
  )
}

export default Providers