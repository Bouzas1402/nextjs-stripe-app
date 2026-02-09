import connectDB from '@/lib/db';
import { UserModel } from '@schemas/User.schema';
import { User } from '@models/User';

export const userRepository = {
  /**
   * Busca un usuario por cualquier conjunto de sus parámetros.
   */
  async get(filter: Partial<User>): Promise<User | null> {
    await connectDB();

    // Mapeamos 'id' a '_id' de forma segura sin usar 'any'
    const { id, ...rest } = filter;
    const query = {
      ...(id ? { _id: id } : {}),
      ...rest
    };

    const doc = await UserModel.findOne(query).lean();
    if (!doc) return null;
    return mapUser(doc);
  },

  async getById(id: string): Promise<User | null> {
    await connectDB();
    const doc = await UserModel.findById(id).lean();
    if (!doc) return null;
    return mapUser(doc);
  },

  async getByEmail(email: string): Promise<User | null> {
    await connectDB();
    const doc = await UserModel.findOne({ email }).lean();
    if (!doc) return null;
    return mapUser(doc);
  },

  async create(data: Omit<User, 'id' | 'pro'>): Promise<User> {
    // Al crear usamos noStore aunque sea una escritura para asegurar consistencia inmediata si se leyera después
    await connectDB();
    // Por defecto 'pro' es false en la creación
    const newDoc = await UserModel.create(data);

    // newDoc may be a mongoose document; convert a plain object and map
    const plain = newDoc.toObject();
    return mapUser(plain);
  },

  async updateProStatus(id: string, isPro: boolean): Promise<User | null> {
    await connectDB();
    const updated = await UserModel.findByIdAndUpdate(
      id,
      { pro: isPro },
      { new: true } // Return devuelva el doc actualizado
    ).lean();

    if (!updated) return null;
    return mapUser(updated);
  }
};

function mapUser(
  doc: Partial<User> & { _id?: { toString?: () => string } | string; id?: string }
): User {
  // Convertir _id o id a string de manera segura
  const id =
    typeof doc.id === 'string'
      ? doc.id
      : doc._id
        ? typeof doc._id === 'string'
          ? doc._id
          : (doc._id.toString?.() ?? '')
        : '';

  return {
    id,
    name: String(doc.name ?? ''),
    surname: String(doc.surname ?? ''),
    email: String(doc.email ?? ''),
    phone: doc.phone ?? undefined,
    pro: Boolean(doc.pro),
    customerId: doc.customerId ?? undefined
  };
}
