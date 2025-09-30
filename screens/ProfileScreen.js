import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen({ navigation, route }) {
  // Default values + updated ones from EditProfileScreen
  const {
    name = "Ray",
    email = "example@example.com",
    phone = "+233 456 7890",
  } = route.params || {};

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Profile</Text>
      </View>

      {/* User Info */}
      <View style={styles.profileInfo}>
        <Image source={require("../assets/profile1.jpg")} style={styles.avatar} />
        <View>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.status}>Available</Text>
        </View>
      </View>

      {/* Email */}
      <View style={styles.infoRow}>
        <Ionicons name="mail-outline" size={22} color="#555" />
        <Text style={styles.infoText}>{email}</Text>
      </View>

      {/* Phone */}
      <View style={styles.infoRow}>
        <Ionicons name="call-outline" size={22} color="#555" />
        <Text style={styles.infoText}>{phone}</Text>
      </View>

      {/* Buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.editBtn}
          onPress={() => navigation.navigate("EditProfile")}
        >
          <Text>Edit Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => navigation.replace("Login")}
        >
          <Text style={{ color: "#fff" }}>Logout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    marginTop: 10, // ✅ Adds space so it doesn’t touch time
  },
  headerText: {
    fontSize: 20,
    fontWeight: "bold",
    marginLeft: 10,
  },
  profileInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
  },
  name: { fontSize: 18, fontWeight: "bold" },
  status: { fontSize: 14, color: "gray" },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  infoText: { marginLeft: 10, fontSize: 16 },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 30,
  },
  editBtn: {
    borderWidth: 1,
    borderColor: "#000",
    padding: 10,
    borderRadius: 6,
    flex: 1,
    marginRight: 10,
    alignItems: "center",
  },
  logoutBtn: {
    backgroundColor: "#7B2CBF",
    padding: 10,
    borderRadius: 6,
    flex: 1,
    alignItems: "center",
  },
});
