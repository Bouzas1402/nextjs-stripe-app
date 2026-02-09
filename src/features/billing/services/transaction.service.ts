import { transactionRepository } from '@repositories/transaction.repository';
import { Transaction } from '@models/Transaction';

/**
 * Registra una nueva transacción en la base de datos
 */
export async function createTransaction(data: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>): Promise<Transaction> {
  return await transactionRepository.create(data);
}

/**
 * Obtiene el historial de transacciones de un cliente
 */
export async function getTransactionsByCustomer(customerId: string): Promise<Transaction[]> {
  return await transactionRepository.getByCustomerId(customerId);
}

export const transactionService = {
  createTransaction,
  getTransactionsByCustomer
};
