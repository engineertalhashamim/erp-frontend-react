import { createSlice } from '@reduxjs/toolkit';
import { SttModuleType } from 'types/sttModule.types';

type sttModuleState = {
  sttModArr: SttModuleType[];
  loading: Boolean;
  error: any;
  success: Boolean;
};

const initialState: sttModuleState = {
  sttModArr: [],
  loading: false,
  error: {},
  success: false
};

const sttModuleSlice = createSlice({
  name: 'sttmodule',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    setAllSttMod: (state, action) => {
      state.sttModArr = action.payload;
      state.error = null;
      state.loading = false;
    },
    setAddSttMod: (state, action) => {
      state.sttModArr.push(action.payload);
      state.error = null;
      state.loading = false;
      state.success = true;
    },
    setDeleteSttMod: (state, action) => {
      state.sttModArr = state.sttModArr.filter((sttmod) => sttmod.id !== action.payload);
      state.loading = false;
      state.error = null;
      state.success = true;
    },
    setUpdateSttMod: (state, action) => {
      const index = state.sttModArr.findIndex((sttmod) => sttmod.id === action.payload.id);
      if (index !== -1) {
        state.sttModArr[index] = action.payload;
      }
      state.loading = false;
      state.error = null;
      state.success = true;
    },
    clearError: (state) => {
      state.error = {};
    }
  }
});

export const { setLoading, setError, setAllSttMod, setAddSttMod, setDeleteSttMod, setUpdateSttMod, clearError } = sttModuleSlice.actions;
export default sttModuleSlice.reducer;
