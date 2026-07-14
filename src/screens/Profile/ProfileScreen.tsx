import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { useAuth } from "../../context/AuthContext";
import CustomButton from "../../components/CustomButton";

const ProfileScreen = () => {
  const { user, logout } = useAuth();

  return (
    <View style={styles.container}>
      <Image source={{ uri: user?.image }} style={styles.avatar} />
      <Text style={styles.name}>{user?.firstName} {user?.lastName}</Text>
      <Text style={styles.email}>{user?.email}</Text>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Username</Text>
        <Text style={styles.cardValue}>{user?.username}</Text>
      </View>

      <CustomButton title="Keluar" onPress={logout} variant="outline" style={{ marginTop: 24 }} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", padding: 24, backgroundColor: "#FFFFFF", paddingTop: 48 },
  avatar: { width: 90, height: 90, borderRadius: 45, backgroundColor: "#F3F4F6" },
  name: { fontSize: 18, fontWeight: "700", color: "#111827", marginTop: 12 },
  email: { fontSize: 13, color: "#6B7280", marginTop: 2 },
  card: { width: "100%", backgroundColor: "#F9FAFB", borderRadius: 10, padding: 16, marginTop: 24 },
  cardLabel: { fontSize: 12, color: "#9CA3AF" },
  cardValue: { fontSize: 15, color: "#111827", fontWeight: "600", marginTop: 2 },
});

export default ProfileScreen;