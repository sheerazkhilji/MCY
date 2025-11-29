import { configureStore } from '@reduxjs/toolkit';
import thunk from 'redux-thunk';
import IndividualReducer from './slice/IndividualSlice'

const store = configureStore({
  reducer: {
    Individual:IndividualReducer
  },
  middleware: [thunk],
});

export default store;