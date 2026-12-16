
import { useDispatch } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { baseApi } from '../api/RTKQuery/baseApi'

export const store = ()=>{
	return configureStore({
	reducer: {
		[baseApi.reducerPath]: baseApi.reducer,
		
	},
	middleware: getDefaultMiddleware =>
		getDefaultMiddleware()
			.concat(baseApi.middleware)
			
})
}

export type AppStore = ReturnType<typeof store>
export type AppDispatch = AppStore['dispatch']
export const useAppDispatch = () => useDispatch<AppDispatch>()

// setupListeners(store.dispatch)
export type RootState = ReturnType<AppStore['getState']>
