import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { HomeStackParamList, Product } from "../../types";
import { fetchProductById } from "../../services/api";
import { useCart } from "../../context/CartContext";
import CustomButton from "../../components/CustomButton";

type Props = NativeStackScreenProps<HomeStackParamList, "ProductDetail">;

const ProductDetailScreen = ({ route }: Props) => {
  const { productId } = route.params;
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");

  useEffect(() => {
    setStatus("loading");
    fetchProductById(productId)
      .then((data) => {
        setProduct(data);
        setStatus("success");
      })
      .catch(() => setStatus("error"));
  }, [productId]);

  if (status === "loading") {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  if (status === "error" || !product) {
    return (
      <View style={styles.centered}>
        <Ionicons name="alert-circle-outline" size={40} color="#EF4444" />
        <Text style={styles.errorText}>Gagal memuat detail produk.</Text>
      </View>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    Alert.alert("Berhasil", `${product.title} ditambahkan ke keranjang.`);
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />
      <View style={styles.content}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.title}>{product.title}</Text>

        <View style={styles.row}>
          <Text style={styles.price}>Rp{(product.price * 1000).toLocaleString("id-ID")}</Text>
          <View style={styles.rating}>
            <Ionicons name="star" size={14} color="#F59E0B" />
            <Text style={styles.ratingText}>{product.rating} / 5</Text>
          </View>
        </View>

        <Text style={styles.stock}>Stok tersedia: {product.stock} unit</Text>

        <Text style={styles.sectionTitle}>Deskripsi</Text>
        <Text style={styles.description}>{product.description}</Text>

        <CustomButton title="+ Tambah ke Keranjang" onPress={handleAddToCart} style={{ marginTop: 20 }} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  image: { width: "100%", height: 280, backgroundColor: "#F3F4F6" },
  content: { padding: 20, paddingBottom: 40 },
  category: { fontSize: 12, color: "#4F46E5", textTransform: "uppercase", fontWeight: "600" },
  title: { fontSize: 22, fontWeight: "700", color: "#111827", marginTop: 4 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 12 },
  price: { fontSize: 20, fontWeight: "800", color: "#111827" },
  rating: { flexDirection: "row", alignItems: "center", gap: 4 },
  ratingText: { color: "#6B7280", fontSize: 13 },
  stock: { fontSize: 13, color: "#059669", marginTop: 8 },
  sectionTitle: { fontSize: 15, fontWeight: "700", color: "#111827", marginTop: 20, marginBottom: 6 },
  description: { fontSize: 14, color: "#4B5563", lineHeight: 21 },
  centered: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24 },
  errorText: { color: "#6B7280", marginTop: 8 },
});

export default ProductDetailScreen;