// screens/ForgotPasswordScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState("");

  const handleReset = () => {
    if (!email) {
      Alert.alert("Error", "Please enter your email or student ID");
      return;
    }
    // Normally you'd call backend API here
    Alert.alert(
      "Password Reset",
      `Instructions have been sent to ${email}`
    );
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Forgot Password</Text>
      </View>

      {/* Instructions */}
      <Text style={styles.instructions}>
        Enter your email or student ID below. We'll send you instructions to reset your password.
      </Text>

      {/* Input */}
      <TextInput
        style={styles.input}
        placeholder="Enter email or student ID"
        value={email}
        onChangeText={setEmail}
      />

      {/* Button */}
      <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
        <Text style={styles.resetText}>Send Reset Link</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 16 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  headerText: { fontSize: 20, fontWeight: "bold", marginLeft: 10 },
  instructions: {
    fontSize: 16,
    color: "#555",
    marginBottom: 20,
    lineHeight: 22,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 12,
    marginBottom: 20,
    fontSize: 16,
  },
  resetBtn: {
    backgroundColor: "#7B2CBF",
    padding: 14,
    borderRadius: 6,
    alignItems: "center",
  },
  resetText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
