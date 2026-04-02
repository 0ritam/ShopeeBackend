export interface Address {
  id: number;
  userId: number;
  name: string;
  addressLine: string;
  city: string;
  state: string;
  landmark?: string | null;
  pincode: string;
  phone: string;
}
