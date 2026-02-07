import { createSlice } from "@reduxjs/toolkit"

const initialState = ''
// const reducer = (state = initialState, action) => {
//   switch (action.type) {
//     case 'FILTER':
//       return state = action.payload
//     default:
//       return state
//   }
// }

// export const submitFilter = (value) => {
//   return {
//     type: 'FILTER',
//     payload: value
//   }
// }

// Exercise 6.10: Create a slice for anecdotes
const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    submitFilter(state, action) {
      return state = action.payload
    }
  }
})

export const { submitFilter } = filterSlice.actions
export default filterSlice.reducer
