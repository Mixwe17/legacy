import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';

import {fetchCustomerById} from '@/features/customers/services/customerApi';
import {Customer} from '@/features/customers/types/customer';

interface CustomerDetailState {
  item: Customer | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: CustomerDetailState = {
  item: null,
  isLoading: false,
  error: null,
};

export const loadCustomerDetail = createAsyncThunk(
  'customerDetail/loadCustomerDetail',
  async (customerId: number) => {
    return fetchCustomerById(customerId);
  },
);

const customerDetailSlice = createSlice({
  name: 'customerDetail',
  initialState,
  reducers: {
    clearCustomerDetail(state) {
      state.item = null;
      state.error = null;
      state.isLoading = false;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadCustomerDetail.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loadCustomerDetail.fulfilled, (state, action) => {
        state.item = action.payload;
        state.isLoading = false;
      })
      .addCase(loadCustomerDetail.rejected, (state, action) => {
        state.error = action.error.message ?? 'Request failed';
        state.isLoading = false;
      });
  },
});

export const {clearCustomerDetail} = customerDetailSlice.actions;
export const customerDetailReducer = customerDetailSlice.reducer;
