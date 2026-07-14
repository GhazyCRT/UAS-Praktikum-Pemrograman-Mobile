// Definisi semua tipe data global agar konsisten di seluruh aplikasi

// Struktur produk sesuai response dari DummyJSON
export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  category: string;
  thumbnail: string;
  images: string[];
}

export interface ProductApiResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

// Item di dalam keranjang belanja (produk + jumlah)
export interface CartItem extends Product {
  quantity: number;
}

// Data user hasil simulasi login (mengikuti struktur DummyJSON auth)
export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
  token: string;
}

// Payload form register (validasi lokal, tidak benar-benar dikirim ke server)
export interface RegisterForm {
  name: string;
  email: string;
  password: string;
}

// Tipe untuk parameter tiap screen di stack Home
export type HomeStackParamList = {
  HomeList: undefined;
  ProductDetail: { productId: number };
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type MainTabParamList = {
  HomeTab: undefined;
  CartTab: undefined;
  ProfileTab: undefined;
};