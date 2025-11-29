export type ProductType = 'one_time' | 'subscription';

export type PaymentStatus = 'pending' | 'succeeded' | 'failed' | 'refunded';

export interface User {
  id: string;
  username?: string;
  fullName?: string;
  avatarUrl?: string;
  bio?: string;
  website?: string;
  isCreator: boolean;
  password?: string; // 密碼字段，註冊時必填
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  creatorId: string;
  title: string;
  description?: string;
  priceAmount: number; // 單位：分 (cents)
  currency: string;
  type: ProductType;
  isActive: boolean;
  createdAt: string;
}

export interface Order {
  id: string;
  creatorId: string;
  supporterId?: string;
  productId: string;
  amountTotal: number;
  amountPlatformFee: number;
  amountCreatorNet: number;
  currency: string;
  status: PaymentStatus;
  providerPaymentId?: string;
  supporterMessage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductWithCreator extends Product {
  creator: User;
}
