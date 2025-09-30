import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ItemDetailsScreen({ route, navigation }) {
  // Default item values
  const [itemName, setItemName] = useState("Student ID");
  const [status, setStatus] = useState("Lost");
  const [location, setLocation] = useState("Campus Library");
  const [dateReported, setDateReported] = useState("09/29/2025");

  return (
    <View style={styles.container}>
      {/* Header with Back Arrow */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Item Details</Text>
      </View>

      {/* Item Image */}
      <Image source={require("../assets/id 2.jpg")} style={styles.itemImage} />

      {/* Item Details */}
      <View style={styles.detailsBox}>
        {/* Item Name */}
        <Text style={styles.label}>Item Name</Text>
        <TextInput
          style={styles.input}
          value={itemName}
          onChangeText={setItemName}
        />

        {/* Status */}
        <Text style={styles.label}>Status</Text>
        <View style={styles.statusRow}>
          <TouchableOpacity
            style={[
              styles.statusButton,
              status === "Lost" && styles.activeLost,
            ]}
            onPress={() => setStatus("Lost")}
          >
            <Text
              style={[
                styles.statusText,
                status === "Lost" && styles.activeText,
              ]}
            >
              Lost
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.statusButton,
              status === "Found" && styles.activeFound,
            ]}
            onPress={() => setStatus("Found")}
          >
            <Text
              style={[
                styles.statusText,
                status === "Found" && styles.activeText,
              ]}
            >
              Found
            </Text>
          </TouchableOpacity>
        </View>

        {/* Location */}
        <Text style={styles.label}>Location</Text>
        <TextInput
          style={styles.input}
          value={location}
          onChangeText={setLocation}
        />

        {/* Date Reported */}
        <Text style={styles.label}>Date Reported</Text>
        <TextInput
          style={styles.input}
          value={dateReported}
          onChangeText={setDateReported}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6fa",
    paddingHorizontal: 16, // margin left + right
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 50, // push down from time area
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginLeft: 10,
    color: "#000",
  },
  itemImage: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    marginBottom: 20,
  },
  detailsBox: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 16,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 16,
    backgroundColor: "#fafafa",
    fontSize: 16,
    color: "#000",
  },
  statusRow: {
    flexDirection: "row",
    marginBottom: 16,
  },
  statusButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: "center",
    marginRight: 10,
  },
  statusText: {
    fontSize: 16,
    color: "#555",
    fontWeight: "500",
  },
  activeLost: {
    backgroundColor: "#ffcccc",
    borderColor: "red",
  },
  activeFound: {
    backgroundColor: "#ccffcc",
    borderColor: "green",
  },
  activeText: {
    color: "#000",
    fontWeight: "bold",
  },
});
