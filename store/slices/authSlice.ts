import type { PayloadAction } from '@reduxjs/toolkit'
import { createSlice } from '@reduxjs/toolkit'
import { RootState } from '../store'

// Define a type for the slice state
interface AuthState {
  user: null | any
}

// Define the initial state using that type
const initialState: AuthState = {
  user: null,
}

export const authSlice = createSlice({
  name: 'auth',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    setUser: (state,actions:PayloadAction<any>) => {
      state.user =actions.payload
    },
    clearUser: (state) => {
      state.user =null
    },
    
  },
})

export const { setUser, clearUser } = authSlice.actions

export default authSlice.reducer