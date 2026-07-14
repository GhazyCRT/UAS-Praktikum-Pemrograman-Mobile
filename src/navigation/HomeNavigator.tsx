import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { HomeStackParamList } from "../types";
import HomeScreen from "../screens/Home/HomeScreen";
import ProductDetailScreen from "../screens/Home/ProductDetailScreen";

const Stack = createNativeStackNavigator<HomeStackParamList>();

const HomeNavigator = () => (
  <Stack.Navigator>
    <Stack.Screen name="HomeList" component={HomeScreen} options={{ title: "KampusMarket" }} />
    <Stack.Screen
      name="ProductDetail"
      component={ProductDetailScreen}
      options={{ title: "Detail Produk" }}
    />
  </Stack.Navigator>
);

export default HomeNavigator;