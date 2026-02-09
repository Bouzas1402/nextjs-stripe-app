import { userRepository } from '@repositories/user.repository';
import { User } from '@models/User';

/**
 * Busca un usuario por cualquier filtro (email, customerId, id, etc.)
 */
export async function get(filter: Partial<User>): Promise<User | null> {
  return await userRepository.get(filter);
}

/**
 * Crea un nuevo usuario o devuelve el existente si ya existe el email
 */
export async function create(data: Omit<User, 'id' | 'pro' | 'customerId'>): Promise<User> {
  const existing = await userRepository.getByEmail(data.email);
  if (existing) return existing;

  return await userRepository.create(data);
}

/**
 * Actualiza el estado pro de un usuario
 */
export async function updateProStatus(id: string, isPro: boolean): Promise<User | null> {
  return await userRepository.updateProStatus(id, isPro);
}

/**
 * Busca por ID
 */
export async function getById(id: string): Promise<User | null> {
  return await userRepository.getById(id);
}

export const userService = {
  get,
  create,
  getById,
  updateProStatus,
};
