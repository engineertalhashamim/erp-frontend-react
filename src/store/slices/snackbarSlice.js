import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  open: false,
  message: '',
  severity: 'success'
};

const snackbarSlice = createSlice({
  name: 'snackbar',
  initialState,
  reducers: {
    showSnackbar: (state, action) => {
      state.open = true;
      state.message = action.payload.message;
      state.severity = action.payload.severity || 'success';
    },
    hideSnakBar: (state) => {
      state.open = false;
      state.message = '';
    }
  }
});

export const { showSnackbar, hideSnakBar } = snackbarSlice.actions;
export default snackbarSlice.reducer;
