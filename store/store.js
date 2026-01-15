import { configureStore } from '@reduxjs/toolkit'
import  racstarReducer  from './racstarSlice'

export const store = configureStore({
  reducer: {
    racstarData : racstarReducer
  },
})

