import {getJson} from '@/api/httpClient';
import {Customer, UsersResponse} from '@/features/customers/types/customer';

export const PAGE_SIZE = 10;

function buildUsersPath(page: number, query: string): string {
  const skip = page * PAGE_SIZE;
  const encodedQuery = encodeURIComponent(query.trim());

  if (encodedQuery.length > 0) {
    return `/users/search?q=${encodedQuery}&limit=${PAGE_SIZE}&skip=${skip}`;
  }

  return `/users?limit=${PAGE_SIZE}&skip=${skip}`;
}

export async function fetchCustomers(page: number, query: string): Promise<UsersResponse> {
  return getJson<UsersResponse>(buildUsersPath(page, query));
}

export async function fetchCustomerById(customerId: number): Promise<Customer> {
  return getJson<Customer>(`/users/${customerId}`);
}
