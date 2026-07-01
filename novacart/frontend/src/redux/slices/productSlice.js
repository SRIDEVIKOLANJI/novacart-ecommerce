import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

export const fetchProducts = createAsyncThunk('products/fetch', async (params = {}) => {
  const { data } = await axios.get('/api/products', { params })
  return data
})

const productSlice = createSlice({
  name: 'products',
  initialState: { items: [], total: 0, loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => { state.loading = true })
      .addCase(fetchProducts.fulfilled, (state, { payload }) => {
        state.loading = false
        state.items = payload.products
        state.total = payload.total
      })
      .addCase(fetchProducts.rejected, (state, { error }) => {
        state.loading = false
        state.error = error.message
      })
  },
})

export default productSlice.reducer
