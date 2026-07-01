import { createSlice } from '@reduxjs/toolkit'

const saved = JSON.parse(localStorage.getItem('wishlist') || '[]')

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: { items: saved },
  reducers: {
    toggleWishlist(state, { payload }) {
      const idx = state.items.findIndex(i => i._id === payload._id)
      if (idx > -1) state.items.splice(idx, 1)
      else state.items.push(payload)
      localStorage.setItem('wishlist', JSON.stringify(state.items))
    },
  },
})

export const { toggleWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer
