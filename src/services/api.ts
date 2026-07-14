import axios from "axios";
import { ProductApiResponse, Product } from "../types";

// Instance axios terpusat agar mudah dikonfigurasi (timeout, base URL, dll)
const api = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10000,
});

// Ambil seluruh produk, dengan dukungan query pencarian
export const fetchProducts = async (
  searchQuery?: string
): Promise<ProductApiResponse> => {
  const endpoint = searchQuery
    ? `/products/search?q=${encodeURIComponent(searchQuery)}`
    : "/products?limit=30";
  const response = await api.get<ProductApiResponse>(endpoint);
  return response.data;
};

// Ambil daftar kategori produk untuk filter
export const fetchCategories = async (): Promise<string[]> => {
  const response = await api.get<string[]>("/products/categories");
  // DummyJSON versi terbaru bisa mengembalikan array of object atau string,
  // maka kita normalisasi menjadi array string
  return response.data.map((item: any) =>
    typeof item === "string" ? item : item.slug
  );
};

// Ambil produk berdasarkan kategori
export const fetchProductsByCategory = async (
  category: string
): Promise<ProductApiResponse> => {
  const response = await api.get<ProductApiResponse>(
    `/products/category/${category}`
  );
  return response.data;
};

// Ambil detail satu produk berdasarkan ID
export const fetchProductById = async (id: number): Promise<Product> => {
  const response = await api.get<Product>(`/products/${id}`);
  return response.data;
};

// Simulasi login menggunakan endpoint auth DummyJSON
export const loginUser = async (username: string, password: string) => {
  const response = await api.post("/auth/login", { username, password });
  return response.data;
};

export default api;