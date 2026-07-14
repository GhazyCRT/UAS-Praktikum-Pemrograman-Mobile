import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AuthStackParamList } from "../../types";
import { useAuth } from "../../context/AuthContext";
import CustomInput from "../../components/CustomInput";
import CustomButton from "../../components/CustomButton";

type Props = NativeStackScreenProps<AuthStackParamList, "Login">;

const LoginScreen = ({ navigation }: Props) => {
  const { login } = useAuth();
  const [username, setUsername] = useState("emilys");
  const [password, setPassword] = useState("emilyspass");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError("");
    if (!username || !password) {
      setError("Username dan password wajib diisi.");
      return;
    }
    if (password.length < 6) {
      setError("Password minimal 6 karakter.");
      return;
    }
    setLoading(true);
    const result = await login(username, password);
    setLoading(false);
    if (!result.success) setError(result.message || "Login gagal.");
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.logo}>🎓 KampusMarket</Text>
        <Text style={styles.subtitle}>Masuk untuk mulai jual-beli barang bekas</Text>

        <CustomInput
          label="Username"
          placeholder="cth: emilys"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />
        <CustomInput
          label="Password"
          placeholder="Minimal 6 karakter"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}

        <CustomButton title="Masuk" onPress={handleLogin} loading={loading} style={{ marginTop: 8 }} />

        <TouchableOpacity onPress={() => navigation.navigate("Register")} style={styles.linkWrap}>
          <Text style={styles.link}>Belum punya akun? Daftar di sini</Text>
        </TouchableOpacity>

        <Text style={styles.hint}>
          Gunakan kredensial dummy dari dummyjson.com/users (mis. emilys / emilyspass)
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: "center", padding: 24, backgroundColor: "#FFFFFF" },
  logo: { fontSize: 28, fontWeight: "800", textAlign: "center", color: "#111827", marginBottom: 4 },
  subtitle: { textAlign: "center", color: "#6B7280", marginBottom: 32, fontSize: 14 },
  error: { color: "#EF4444", marginBottom: 12, fontSize: 13, textAlign: "center" },
  linkWrap: { marginTop: 20, alignItems: "center" },
  link: { color: "#4F46E5", fontSize: 14, fontWeight: "500" },
  hint: { marginTop: 24, fontSize: 11, color: "#9CA3AF", textAlign: "center" },
});

export default LoginScreen;