import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Alert } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AuthStackParamList, RegisterForm } from "../../types";
import CustomInput from "../../components/CustomInput";
import CustomButton from "../../components/CustomButton";

type Props = NativeStackScreenProps<AuthStackParamList, "Register">;

// Regex sederhana untuk validasi format email
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RegisterScreen = ({ navigation }: Props) => {
  const [form, setForm] = useState<RegisterForm>({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState<Partial<RegisterForm>>({});

  const validate = (): boolean => {
    const newErrors: Partial<RegisterForm> = {};
    if (!form.name.trim()) newErrors.name = "Nama wajib diisi.";
    if (!EMAIL_REGEX.test(form.email)) newErrors.email = "Format email tidak valid.";
    if (form.password.length < 6) newErrors.password = "Password minimal 6 karakter.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = () => {
    if (!validate()) return;
    // DummyJSON tidak benar-benar menyimpan user baru, jadi kita simulasikan sukses
    Alert.alert("Registrasi Berhasil", "Silakan login menggunakan akun demo.", [
      { text: "OK", onPress: () => navigation.navigate("Login") },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Buat Akun Baru</Text>

      <CustomInput
        label="Nama Lengkap"
        placeholder="Nama kamu"
        value={form.name}
        onChangeText={(text) => setForm({ ...form, name: text })}
        error={errors.name}
      />
      <CustomInput
        label="Email"
        placeholder="nama@kampus.ac.id"
        value={form.email}
        onChangeText={(text) => setForm({ ...form, email: text })}
        keyboardType="email-address"
        autoCapitalize="none"
        error={errors.email}
      />
      <CustomInput
        label="Password"
        placeholder="Minimal 6 karakter"
        value={form.password}
        onChangeText={(text) => setForm({ ...form, password: text })}
        secureTextEntry
        error={errors.password}
      />

      <CustomButton title="Daftar" onPress={handleRegister} style={{ marginTop: 8 }} />
      <CustomButton
        title="Kembali ke Login"
        onPress={() => navigation.goBack()}
        variant="outline"
        style={{ marginTop: 12 }}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: "center", padding: 24, backgroundColor: "#FFFFFF" },
  title: { fontSize: 24, fontWeight: "700", color: "#111827", marginBottom: 24, textAlign: "center" },
});

export default RegisterScreen;