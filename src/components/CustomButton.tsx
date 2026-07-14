import React from "react";
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, ViewStyle } from "react-native";

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "outline";
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

const CustomButton = ({
  title,
  onPress,
  variant = "primary",
  loading = false,
  disabled = false,
  style,
}: CustomButtonProps) => {
  const isOutline = variant === "outline";
  return (
    <TouchableOpacity
      style={[
        styles.base,
        isOutline ? styles.outline : styles.primary,
        (disabled || loading) && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={isOutline ? "#4F46E5" : "#FFFFFF"} />
      ) : (
        <Text style={[styles.text, isOutline && styles.outlineText]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    height: 48,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  primary: { backgroundColor: "#4F46E5" },
  outline: { backgroundColor: "transparent", borderWidth: 1.5, borderColor: "#4F46E5" },
  disabled: { opacity: 0.5 },
  text: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
  outlineText: { color: "#4F46E5" },
});

export default CustomButton;