import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function NotificationsScreen({ navigation }) {
  const notifications = [
    {
      id: 1,
      type: "Lost Item: Wallet",
      desc: "Wallet found near the park",
      time: "2 hours ago",
    },
    {
      id: 2,
      type: "Found Item: Student ID",
      desc: "Student ID found at the cafe",
      time: "3 hours ago",
    },
    {
      id: 3,
      type: "Lost Item: Backpack",
      desc: "Pink backpack left at the library",
      time: "5 hours ago",
    },
  ];

  const handleNotificationPress = (item) => {
    // You can either navigate or show alert
    // navigation.navigate("ItemDetails", { item });
    Alert.alert("Notification Selected", `${item.type}\n${item.desc}`);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Notifications</Text>
      </View>

      {/* Mark all as read */}
      <TouchableOpacity style={styles.markReadBtn}>
        <Text style={styles.markReadText}>Mark All as Read</Text>
      </TouchableOpacity>

      {/* Notifications list */}
      <ScrollView>
        <Text style={styles.sectionTitle}>Recent Notifications</Text>
        {notifications.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.notificationCard}
            onPress={() => handleNotificationPress(item)}
          >
            <Ionicons name="notifications-outline" size={28} color="#555" />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.notificationTitle}>{item.type}</Text>
              <Text style={styles.notificationDesc}>{item.desc}</Text>
            </View>
            <Text style={styles.notificationTime}>{item.time}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Clear button */}
      <TouchableOpacity style={styles.clearBtn}>
        <Text style={styles.clearBtnText}>Clear Notifications</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 50, // pushes content below status bar
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  headerText: {
    fontSize: 20,
    fontWeight: "bold",
    marginLeft: 10,
  },
  markReadBtn: {
    backgroundColor: "#7B2CBF",
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
    marginBottom: 15,
  },
  markReadText: { color: "#fff", fontWeight: "bold" },
  sectionTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 10 },
  notificationCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  notificationTitle: { fontWeight: "bold" },
  notificationDesc: { fontSize: 12, color: "#666" },
  notificationTime: { fontSize: 12, color: "green", marginLeft: 10 },
  clearBtn: {
    backgroundColor: "#7B2CBF",
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
    marginVertical: 15,
  },
  clearBtnText: { color: "#fff", fontWeight: "bold" },
});
