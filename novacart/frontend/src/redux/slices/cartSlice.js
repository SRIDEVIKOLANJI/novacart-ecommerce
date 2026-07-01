import { createSlice } from '@reduxjs/toolkit'

const saved = JSON.parse(localStorage.getItem('cart') || '[]')

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: saved },
  reducers: {
    addToCart(state, { payload }) {
      const idx = state.items.findIndex(i => i._id === payload._id)
      if (idx > -1) state.items[idx].qty += 1
      else state.items.push({ ...payload, qty: 1 })
      localStorage.setItem('cart', JSON.stringify(state.items))
    },
    removeFromCart(state, { payload }) {
      state.items = state.items.filter(i => i._id !== payload)
      localStorage.setItem('cart', JSON.stringify(state.items))
    },
    updateQty(state, { payload: { id, qty } }) {
      const item = state.items.find(i => i._id === id)
      if (item) item.qty = qty
      localStorage.setItem('cart', JSON.stringify(state.items))
    },
    clearCart(state) {
      state.items = []
      localStorage.removeItem('cart')
    },
  },
})

export const { addToCart, removeFromCart, updateQty, clearCart } = cartSlice.actions
export default cartSlice.reducer
