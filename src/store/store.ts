import {configureStore} from '@reduxjs/toolkit';

import {customerDetailReducer} from '@/features/customers/slices/customerDetailSlice';
import {customersReducer} from '@/features/customers/slices/customersSlice';

export const store = configureStore({
  reducer: {
    customers: customersReducer,
    customerDetail: customerDetailReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
