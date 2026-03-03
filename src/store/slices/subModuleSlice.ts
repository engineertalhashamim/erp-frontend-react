import { createSlice } from '@reduxjs/toolkit';
import { subModuleType } from 'types/subModule.types';

type subModuleState = {
  subModArr: subModuleType[];
  loading: Boolean;
  error: any;
  success: Boolean;
};

const initialState: subModuleState = {
  subModArr: [],
  loading: false,
  error: {},
  success: false
};

const subModuleSlice = createSlice({
  name: 'subModule',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    setAllSubMod: (state, action) => {
      state.subModArr = action.payload;
      state.error = null;
      state.loading = false;
    },
    setAddSubMod: (state, action) => {
      state.subModArr.push(action.payload);
      state.error = null;
      state.loading = false;
      state.success = true;
    },
    setDeleteSubMod: (state, action) => {
      state.subModArr = state.subModArr.filter((submod) => submod.id !== action.payload);
      state.loading = false;
      state.error = null;
      state.success = true;
    },
    setUpdateSubMod: (state, action) => {
      const index = state.subModArr.findIndex((submod) => submod.id === action.payload.id);
      if (index !== -1) {
        state.subModArr[index] = action.payload;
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

export const { setLoading, setError, setAllSubMod, setAddSubMod, setDeleteSubMod, setUpdateSubMod, clearError } = subModuleSlice.actions;
export default subModuleSlice.reducer;
