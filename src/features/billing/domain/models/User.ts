export interface User {
  id: string;
  customerId?: string;
  name: string;
  surname: string;
  email: string;
  phone?: string;
  pro: boolean; // Indica si el usuario tiene suscripción activa
  createdAt: Date;
  updatedAt: Date;
}
