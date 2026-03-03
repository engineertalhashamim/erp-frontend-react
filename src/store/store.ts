import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import snackbarReducer from './slices/snackbarSlice.js';
import clientReducer from './slices/clientSlice.js';
import contactReducer from './slices/contactSlice.js';
import contractReducer from './slices/contractSlice.js';
import statusReducer from './slices/statusSlice.js';
import sourceReducer from './slices/sourceSlice.js';
import userReducer from './slices/userSlice.js';
import leadReducer from './slices/leadSlice.js';
import sttModuleReducer from './slices/sttModuleSlice.js';
import subModuleReducer from './slices/subModuleSlice.js';

import { combineReducers, configureStore } from '@reduxjs/toolkit';

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['user']
};

const rootReducer = combineReducers({
  snackbar: snackbarReducer,
  client: clientReducer,
  contact: contactReducer,
  contract: contractReducer,
  status: statusReducer,
  source: sourceReducer,
  user: userReducer,
  lead: leadReducer,
  sttModule: sttModuleReducer,
  subModule: subModuleReducer
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false
    })
});

export const persistor = persistStore(store);
export default store;

// RootState = All store type
export type RootState = ReturnType<typeof rootReducer>;

// AppDispatch = store of dispatch type
export type AppDispatch = typeof store.dispatch;
