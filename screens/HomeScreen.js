import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";

export default function HomeScreen({ navigation }) {
  // Example items data
  const items = [
    {
      id: 1,
      name: "Student ID",
      status: "Lost",
      image: require("../assets/id 2.jpg"),
      location: "Café, Legon",
      date: "09/20/2025",
    },
    {
      id: 2,
      name: "Wallet",
      status: "Found",
      image: require("../assets/wallet.jpg"),
      location: "Park, Legon",
      date: "09/22/2025",
    },
    {
      id: 3,
      name: "Backpack",
      status: "Lost",
      image: require("../assets/bagp.jpg"),
      location: "Library, Legon",
      date: "09/18/2025",
    },
    {
      id: 4,
      name: "Keys",
      status: "Found",
      image: require("../assets/key.jpg"),
      location: "Hostel, Legon",
      date: "09/25/2025",
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Lost and Found</Text>
        </View>

        {/* Top two large images */}
        <View style={styles.row}>
          <Image source={require("../assets/lost 2.jpg")} style={styles.bigImage} />
          <Image source={require("../assets/found.jpg")} style={styles.bigImage} />
        </View>

        {/* Items */}
        <Text style={styles.sectionTitle}>Items</Text>
        <View style={styles.itemsGrid}>
          {items.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.itemCard}
              onPress={() => navigation.navigate("ItemDetails", { item })}
            >
              <Image source={item.image} style={styles.itemImage} />
              <Text style={styles.itemText}>
                {item.name} - {item.status}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Report button */}
        <TouchableOpacity
          style={styles.reportBtn}
          onPress={() => navigation.navigate("ReportItem")}
        >
          <Text style={styles.reportText}>Report Lost / Found Item</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f5f6fa" },
  container: { flex: 1, backgroundColor: "#f5f6fa", padding: 16 },
  header: { alignItems: "center", marginBottom: 20, paddingTop: 12 },
  title: { fontSize: 22, fontWeight: "600", color: "#000" },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
  bigImage: { width: "48%", height: 150, borderRadius: 10 },
  sectionTitle: { fontSize: 20, fontWeight: "600", marginBottom: 10, color: "#000" },
  itemsGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  itemCard: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 16,
    alignItems: "center",
    padding: 8,
    elevation: 2,
  },
  itemImage: { width: "100%", height: 120, borderRadius: 8 },
  itemText: { marginTop: 6, fontWeight: "500", color: "#000" },
  reportBtn: {
    backgroundColor: "red",
    borderRadius: 20,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 30,
  },
  reportText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
