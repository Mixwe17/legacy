import {createAsyncThunk, createSlice, PayloadAction} from '@reduxjs/toolkit';

import {fetchCustomers} from '@/features/customers/services/customerApi';
import {Customer} from '@/features/customers/types/customer';

interface FetchPayload {
  query: string;
  page: number;
  reset: boolean;
}

interface CustomersState {
  items: Customer[];
  page: number;
  total: number;
  query: string;
  isInitialLoading: boolean;
  isFetchingMore: boolean;
  isRefreshing: boolean;
  error: string | null;
}

const initialState: CustomersState = {
  items: [],
  page: 0,
  total: 0,
  query: '',
  isInitialLoading: false,
  isFetchingMore: false,
  isRefreshing: false,
  error: null,
};

export const loadCustomers = createAsyncThunk(
  'customers/loadCustomers',
  async ({query, page}: Pick<FetchPayload, 'query' | 'page'>) => {
    const response = await fetchCustomers(page, query);
    return {response, page, query};
  },
);

const customersSlice = createSlice({
  name: 'customers',
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>) {
      state.query = action.payload;
    },
    clearCustomersError(state) {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadCustomers.pending, (state, action) => {
        const isNextPage = action.meta.arg.page > 0;
        const isRefresh = action.meta.arg.page === 0 && state.items.length > 0;

        state.error = null;

        if (isNextPage) {
          state.isFetchingMore = true;
          return;
        }

        if (isRefresh) {
          state.isRefreshing = true;
          return;
        }

        state.isInitialLoading = true;
      })
      .addCase(loadCustomers.fulfilled, (state, action) => {
        const {response, page, query} = action.payload;
        const shouldReplace = page === 0;

        state.query = query;
        state.page = page;
        state.total = response.total;
        state.items = shouldReplace ? response.users : [...state.items, ...response.users];

        state.isInitialLoading = false;
        state.isFetchingMore = false;
        state.isRefreshing = false;
      })
      .addCase(loadCustomers.rejected, (state, action) => {
        state.error = action.error.message ?? 'Request failed';
        state.isInitialLoading = false;
        state.isFetchingMore = false;
        state.isRefreshing = false;
      });
  },
});

export const {setQuery, clearCustomersError} = customersSlice.actions;
export const customersReducer = customersSlice.reducer;
