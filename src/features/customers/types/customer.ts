export type Gender = 'male' | 'female' | string;

export interface Company {
  department: string;
  name: string;
  title: string;
  address?: {
    address: string;
    city: string;
    state: string;
    country?: string;
  };
}

export interface Bank {
  cardExpire: string;
  cardNumber: string;
  cardType: string;
  currency: string;
  iban: string;
}

export interface Customer {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  gender: Gender;
  email: string;
  phone: string;
  image: string;
  company?: Company;
  bank?: Bank;
  address?: {
    address: string;
    city: string;
    state: string;
    postalCode: string;
  };
}

export interface UsersResponse {
  users: Customer[];
  total: number;
  skip: number;
  limit: number;
}
