import React from "react";
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "../../context/CartContext";
import { CartItem } from "../../types";
import CustomButton from "../../components/CustomButton";

const CartScreen = () => {
  const { cartItems, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (cartItems.length === 0) {
    return (
      <View style={styles.centered}>
        <Ionicons name="cart-outline" size={56} color="#D1D5DB" />
        <Text style={styles.emptyText}>Keranjang kamu masih kosong.</Text>
      </View>
    );
  }

  const renderItem = ({ item }: { item: CartItem }) => (
    <View style={styles.itemCard}>
      <Image source={{ uri: item.thumbnail }} style={styles.thumb} />
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text style={styles.itemTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.itemPrice}>Rp{(item.price * 1000).toLocaleString("id-ID")}</Text>

        <View style={styles.qtyRow}>
          <TouchableOpacity onPress={() => updateQuantity(item.id, item.quantity - 1)} style={styles.qtyBtn}>
            <Ionicons name="remove" size={16} color="#4F46E5" />
          </TouchableOpacity>
          <Text style={styles.qtyText}>{item.quantity}</Text>
          <TouchableOpacity onPress={() => updateQuantity(item.id, item.quantity + 1)} style={styles.qtyBtn}>
            <Ionicons name="add" size={16} color="#4F46E5" />
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity onPress={() => removeFromCart(item.id)}>
        <Ionicons name="trash-outline" size={20} color="#EF4444" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 12 }}
      />
      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>Rp{(totalPrice * 1000).toLocaleString("id-ID")}</Text>
        </View>
        <CustomButton title="Checkout" onPress={() => {}} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB" },
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: { color: "#9CA3AF", marginTop: 12, fontSize: 14 },
  itemCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  thumb: { width: 60, height: 60, borderRadius: 8, backgroundColor: "#F3F4F6" },
  itemTitle: { fontSize: 14, fontWeight: "600", color: "#111827" },
  itemPrice: { fontSize: 13, color: "#4F46E5", marginTop: 2 },
  qtyRow: { flexDirection: "row", alignItems: "center", marginTop: 6, gap: 10 },
  qtyBtn: { width: 26, height: 26, borderRadius: 6, backgroundColor: "#EEF2FF", alignItems: "center", justifyContent: "center" },
  qtyText: { fontSize: 14, fontWeight: "600" },
  footer: { padding: 16, borderTopWidth: 1, borderTopColor: "#E5E7EB", backgroundColor: "#FFFFFF" },
  totalRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },
  totalLabel: { fontSize: 15, color: "#374151" },
  totalValue: { fontSize: 18, fontWeight: "800", color: "#111827" },
});

export default CartScreen;