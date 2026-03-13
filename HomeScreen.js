import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { PRODUCTS } from "./products";
import { useShop } from "./ShopContext";

export default function HomeScreen({ navigation }) {
  const { cartItems, wishlistItems, addToCart, toggleWishlist } = useShop();

  const isInWishlist = (productId) =>
    wishlistItems.some((item) => item.id === productId);

  const isInCart = (productId) =>
    cartItems.some((item) => item.id === productId);

  const renderProduct = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.cardContent}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.price}>${item.price.toFixed(2)}</Text>
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate("ProductDetails", { product: item })}
          >
            <Text style={styles.actionText}>View</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => addToCart(item)}
          >
            <Text style={styles.actionText}>
              {isInCart(item.id) ? "Add Again" : "Add to Cart"}
            </Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.wishlistButton}
          onPress={() => toggleWishlist(item)}
        >
          <Text style={styles.wishlistText}>
            {isInWishlist(item.id) ? "Remove from Wishlist" : "Add to Wishlist"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Products</Text>
      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        renderItem={renderProduct}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    fontSize: 24,
    fontWeight: "600",
    padding: 16,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  card: {
    flexDirection: "row",
    padding: 12,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    backgroundColor: "#fafafa",
    alignItems: "center",
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 12,
  },
  cardContent: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
  },
  price: {
    marginTop: 4,
    fontSize: 14,
    color: "#555",
  },
  actions: {
    flexDirection: "row",
    marginTop: 10,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0066cc",
    borderRadius: 8,
    marginRight: 8,
  },
  actionText: {
    color: "#fff",
    fontWeight: "600",
  },
  wishlistButton: {
    marginTop: 10,
    alignSelf: "flex-start",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#0066cc",
  },
  wishlistText: {
    color: "#0066cc",
    fontWeight: "600",
  },
});
