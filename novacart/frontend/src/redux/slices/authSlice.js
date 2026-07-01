import { createSlice } from '@reduxjs/toolkit'

const user = JSON.parse(localStorage.getItem('user') || 'null')

const authSlice = createSlice({
  name: 'auth',
  initialState: { user },
  reducers: {
    setUser(state, { payload }) {
      state.user = payload
      localStorage.setItem('user', JSON.stringify(payload))
    },
    logout(state) {
      state.user = null
      localStorage.removeItem('user')
    },
  },
})

export const { setUser, logout } = authSlice.actions
export default authSlice.reducer
