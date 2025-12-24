import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
  FlatList,
  TouchableOpacity
} from "react-native";
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@favorites_list_v1";

const PRODUCTS = ["Laptop", "Phone", "Headphones"];

export default function FavoritesScreen() {
  const [favorites, setFavorites] = useState([]);

  // ✅ load stored favorites on start
  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) setFavorites(JSON.parse(saved));
    } catch (e) {
      console.log("Load error:", e);
    }
  };

  const saveFavorites = async (list) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      console.log("Save error:", e);
    }
  };

  const addToFavorites = async (product) => {
    // ✅ prevent duplicates
    if (favorites.includes(product)) {
      Alert.alert("Info", "Already in Favorites!");
      return;
    }

    const updated = [...favorites, product];
    setFavorites(updated);
    await saveFavorites(updated);

    // ✅ message
    Alert.alert("Success", "Added to Favorites ✅");
  };

  const removeFavorite = async (product) => {
    const updated = favorites.filter((x) => x !== product);
    setFavorites(updated);
    await saveFavorites(updated);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.bigTitle}>Products</Text>

        {PRODUCTS.map((p) => (
          <View key={p} style={styles.productBox}>
            <Text style={styles.productName}>{p}</Text>

            <Pressable style={styles.btn} onPress={() => addToFavorites(p)}>
              <Text style={styles.btnText}>ADD TO FAVORITES</Text>
            </Pressable>
          </View>
        ))}

        <Text style={[styles.bigTitle, { marginTop: 16 }]}>Favorites</Text>

        {favorites.length === 0 ? (
          <Text style={styles.empty}>No favorites yet.</Text>
        ) : (
          <FlatList
            data={favorites}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <View style={styles.favRow}>
                <Text style={styles.favText}>{item}</Text>

                <TouchableOpacity onPress={() => removeFavorite(item)}>
                  <FontAwesome6 name="trash-alt" size={20} color="red" />
                </TouchableOpacity>
              </View>
            )}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f3f3",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  card: {
    width: "92%",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    elevation: 3,
  },
  bigTitle: {
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 10,
  },
  productBox: {
    backgroundColor: "#eee",
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  productName: {
    fontSize: 14,
    marginBottom: 8,
    fontWeight: "600",
  },
  btn: {
    backgroundColor: "#1e88e5",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  btnText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 12,
  },
  empty: {
    color: "#777",
    marginTop: 6,
  },
  favRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  favText: { fontSize: 14 },
  deleteIcon: { fontSize: 18  },
});
