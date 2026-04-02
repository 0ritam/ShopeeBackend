export interface User {
  id: number;
  email: string;
  name: string;
  phone: string;
  password?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  name: string;
  phone: string;
  password: string;
}
