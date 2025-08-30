import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { findUserByEmail, findUserById, createUser, type NewUser, type User } from './data';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

export function generateToken(userId: number): string {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string): { userId: number } | null {
  try {
    return jwt.verify(token, JWT_SECRET) as { userId: number };
  } catch {
    return null;
  }
}

export async function createUserAuth(userData: Omit<NewUser, 'id' | 'createdAt'>): Promise<User> {
  const hashedPassword = await hashPassword(userData.password);
  return createUser({
    ...userData,
    password: hashedPassword,
  });
}

export async function findUserByEmailAuth(email: string): Promise<User | undefined> {
  return findUserByEmail(email);
}

export async function findUserByIdAuth(id: number): Promise<User | undefined> {
  return findUserById(id);
}
