import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  message: '',
  show: false,
}

const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    toggleNotification(state, action) {
      const newContent = {
        message: action.payload,
        show: !state.show,
      }
      return state = newContent
    }
  }
})

export const { toggleNotification } = notificationSlice.actions
export default notificationSlice.reducer
