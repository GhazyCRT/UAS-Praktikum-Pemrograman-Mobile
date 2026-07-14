import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TextInput,
  ActivityIndicator,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { HomeStackParamList, Product } from "../../types";
import { fetchProducts, fetchCategories, fetchProductsByCategory } from "../../services/api";
import { useDebounce } from "../../hooks/useDebounce";
import ProductCard from "../../components/ProductCard";

type Props = NativeStackScreenProps<HomeStackParamList, "HomeList">;

type Status = "idle" | "loading" | "success" | "error";

const HomeScreen = ({ navigation }: Props) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [refreshing, setRefreshing] = useState(false);

  const debouncedQuery = useDebounce(searchQuery, 500); // Debounce agar tidak fetch tiap ketikan

  // Ambil daftar kategori sekali saat mount
  useEffect(() => {
    fetchCategories().then(setCategories).catch(() => setCategories([]));
  }, []);

  const loadProducts = useCallback(async () => {
    setStatus("loading");
    try {
      let data;
      if (selectedCategory) {
        data = await fetchProductsByCategory(selectedCategory);
      } else {
        data = await fetchProducts(debouncedQuery || undefined);
      }
      setProducts(data.products);
      setStatus("success");
    } catch (err) {
      setStatus("error"); // Aplikasi tidak crash, cukup tampilkan pesan error
    }
  }, [debouncedQuery, selectedCategory]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadProducts();
    setRefreshing(false);
  };

  return (
    <View style={styles.container}>
      {/* Search bar */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color="#9CA3AF" />
        <TextInput
          style={styles.searchInput}
          placeholder="Cari barang bekas..."
          value={searchQuery}
          onChangeText={(text) => {
            setSearchQuery(text);
            setSelectedCategory(null); // Reset filter kategori saat search
          }}
        />
      </View>

      {/* Filter kategori */}
      <View style={styles.categoryWrapper}>
        <FlatList
          horizontal
          data={["Semua", ...categories]}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          style={styles.categoryList}
          contentContainerStyle={styles.categoryListContent}
          renderItem={({ item }) => {
            const isActive = item === "Semua" ? !selectedCategory : selectedCategory === item;
            return (
              <TouchableOpacity
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => {
                  setSearchQuery("");
                  setSelectedCategory(item === "Semua" ? null : item);
                }}
              >
                <Text style={[styles.chipText, isActive && styles.chipTextActive]}>{item}</Text>
              </TouchableOpacity>
            );
          }}
        />
        {/* Fade di ujung kanan: menandakan masih ada filter lain yang bisa digeser,
            supaya chip terakhir terlihat "memudar" bukan "kepotong" mendadak */}
        <LinearGradient
          colors={["transparent", "#F9FAFB"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.categoryFade}
          pointerEvents="none"
        />
      </View>

      {/* Konten utama: loading / error / success */}
      {status === "loading" && !refreshing ? (
        <ActivityIndicator size="large" color="#4F46E5" style={{ marginTop: 40 }} />
      ) : status === "error" ? (
        <View style={styles.centered}>
          <Ionicons name="cloud-offline-outline" size={40} color="#9CA3AF" />
          <Text style={styles.errorText}>Gagal memuat produk. Periksa koneksi internet.</Text>
          <TouchableOpacity onPress={loadProducts}>
            <Text style={styles.retryText}>Coba Lagi</Text>
          </TouchableOpacity>
        </View>
      ) : products.length === 0 ? (
        <View style={styles.centered}>
          <Text style={styles.errorText}>Produk tidak ditemukan.</Text>
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          contentContainerStyle={{ padding: 6 }}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() => navigation.navigate("ProductDetail", { productId: item.id })}
            />
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB" },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    margin: 12,
    marginBottom: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    height: 44,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 14, color: "#111827" },
  categoryWrapper: { position: "relative", marginBottom: 4 },
  categoryList: { maxHeight: 44 },
  categoryListContent: { paddingHorizontal: 12, alignItems: "center" },
  categoryFade: { position: "absolute", right: 0, top: 0, bottom: 0, width: 28 },
  chip: {
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
    marginRight: 8,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
  },
  chipActive: { backgroundColor: "#4F46E5" },
  chipText: { fontSize: 12, color: "#374151", textTransform: "capitalize" },
  chipTextActive: { color: "#FFFFFF", fontWeight: "600" },
  centered: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24 },
  errorText: { color: "#6B7280", marginTop: 8, textAlign: "center" },
  retryText: { color: "#4F46E5", marginTop: 12, fontWeight: "600" },
});

export default HomeScreen;