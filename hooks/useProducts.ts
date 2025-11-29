'use client';

import { useLocalStorage } from '@/lib/useLocalStorage';
import { Product, ProductWithCreator, User } from '@/types';
import { useAuth } from './useAuth';

export function useProducts() {
  const [products, setProducts] = useLocalStorage<Product[]>('yaofan-products', []);
  const { user } = useAuth();

  const addProduct = (productData: Omit<Product, 'id' | 'createdAt'>) => {
    const newProduct: Product = {
      ...productData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setProducts((prev) => [newProduct, ...prev]);
    return newProduct;
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const getActiveProducts = (): ProductWithCreator[] => {
    if (typeof window === 'undefined') return [];
    const users = JSON.parse(localStorage.getItem('yaofan-users') || '[]') as User[];
    return products
      .filter((p) => p.isActive)
      .map((p) => ({
        ...p,
        creator: users.find((u) => u.id === p.creatorId) || {
          id: p.creatorId,
          username: 'Unknown',
          fullName: 'Unknown',
          isCreator: true,
          createdAt: '',
          updatedAt: '',
        },
      }));
  };

  const getUserProducts = (userId: string): Product[] => {
    return products.filter((p) => p.creatorId === userId);
  };

  const getProductById = (id: string): ProductWithCreator | undefined => {
    if (typeof window === 'undefined') return undefined;
    const users = JSON.parse(localStorage.getItem('yaofan-users') || '[]') as User[];
    const product = products.find((p) => p.id === id);
    if (!product) return undefined;
    return {
      ...product,
      creator: users.find((u) => u.id === product.creatorId) || {
        id: product.creatorId,
        username: 'Unknown',
        fullName: 'Unknown',
        isCreator: true,
        createdAt: '',
        updatedAt: '',
      },
    };
  };

  return {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    getActiveProducts,
    getUserProducts,
    getProductById,
  };
}
