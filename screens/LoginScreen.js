import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please enter Email/Student ID and Password");
      return;
    }
    navigation.navigate("MainTabs"); // go to bottom tabs after login
  };

  return (
    <View style={styles.container}>
      <View style={styles.header} />
      <Text style={styles.title}>Your Profile</Text>

      <Image
        source={require("../assets/lostfound.png")}
        style={styles.logo}
      />

      <Text style={styles.appName}>Lost & Found</Text>

      <TextInput
        style={styles.input}
        placeholder="Email or Student ID"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity onPress={() => navigation.navigate("ForgotPassword")}>
        <Text style={styles.forgot}>Forgot Password?</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        Don’t have an account?
        <Text
          style={styles.signup}
          onPress={() => navigation.navigate("Signup")}
        >
          {" "}Sign up
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", alignItems: "center" },
  header: {
    backgroundColor: "#8A2BE2",
    height: 120,
    width: "100%",
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  title: {
    position: "absolute",
    top: 70,
    left: 20,
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  logo: { width: 120, height: 120, marginTop: 60, resizeMode: "contain" },
  appName: { fontSize: 20, fontWeight: "bold", color: "#8A2BE2", marginTop: 10 },
  input: {
    width: "80%",
    height: 50,
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 10,
    marginTop: 20,
    paddingHorizontal: 10,
  },
  forgot: { alignSelf: "flex-end", marginRight: "10%", marginTop: 10, color: "gray" },
  button: {
    width: "80%",
    height: 50,
    backgroundColor: "#8A2BE2",
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  footer: { marginTop: 20 },
  signup: { color: "red", fontWeight: "bold" },
});
