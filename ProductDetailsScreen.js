import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useShop } from "./ShopContext";

export default function ProductDetailsScreen({ route }) {
  const { product } = route.params || {};
  const { addToCart, wishlistItems, toggleWishlist } = useShop();

  if (!product) {
    return (
      <View style={styles.centered}>
        <Text style={styles.message}>No product selected.</Text>
      </View>
    );
  }

  const inWishlist = wishlistItems.some((item) => item.id === product.id);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.title}>{product.name}</Text>
      <Text style={styles.price}>${product.price.toFixed(2)}</Text>
      <Text style={styles.description}>{product.description}</Text>

      <TouchableOpacity style={styles.button} onPress={() => addToCart(product)}>
        <Text style={styles.buttonText}>Add to Cart</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.secondaryButton]}
        onPress={() => toggleWishlist(product)}
      >
        <Text style={[styles.buttonText, styles.secondaryText]}>
          {inWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: "center",
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  message: {
    fontSize: 16,
    color: "#333",
  },
  image: {
    width: 240,
    height: 240,
    borderRadius: 16,
    marginBottom: 14,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
  },
  price: {
    fontSize: 18,
    color: "#444",
    marginTop: 8,
  },
  description: {
    marginTop: 12,
    textAlign: "center",
    color: "#555",
    lineHeight: 20,
  },
  button: {
    width: "100%",
    marginTop: 18,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: "#0066cc",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  secondaryButton: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#0066cc",
  },
  secondaryText: {
    color: "#0066cc",
  },
});
