// screens/ChatConversationScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ChatConversationScreen({ route, navigation }) {
  const { user } = route.params;
  const [messages, setMessages] = useState([
    { id: "1", text: "Hey! I found your ID near the cafeteria.", sender: "them", time: "10:15 AM" },
    { id: "2", text: "Oh wow, thank you so much! When can I come pick it up?", sender: "me", time: "10:15 AM" },
    { id: "3", text: "I’m around the library now. I can meet you in 10 minutes.", sender: "them", time: "10:15 AM" },
    { id: "4", text: "Perfect! See you there.", sender: "me", time: "10:15 AM" },
    { id: "5", text: "Also, there was a small scratch on the corner. Just letting you know.", sender: "them", time: "10:15 AM" },
    { id: "6", text: "No worries, thanks for telling me.", sender: "me", time: "10:15 AM" },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (input.trim() === "") return;
    const newMessage = {
      id: Date.now().toString(),
      text: input,
      sender: "me",
      time: "10:16 AM",
    };
    setMessages([...messages, newMessage]);
    setInput("");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Image source={user.image} style={styles.avatar} />
        <Text style={styles.headerTitle}>{user.name}</Text>
      </View>

      {/* Chat Messages */}
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.messageRow}>
            {item.sender === "them" && (
              <Image source={user.image} style={styles.messageAvatar} />
            )}
            <View style={styles.messageBubble}>
              <Text style={styles.messageSender}>
                {item.sender === "me" ? "You" : user.name}
              </Text>
              <Text style={styles.messageText}>{item.text}</Text>
              <Text style={styles.messageTime}>{item.time}</Text>
            </View>
          </View>
        )}
        contentContainerStyle={{ padding: 15 }}
      />

      {/* Input Area */}
      <View style={styles.inputContainer}>
        <TouchableOpacity style={styles.attachmentButton}>
          <Ionicons name="attach" size={20} color="#555" />
        </TouchableOpacity>
        <TextInput
          placeholder="Type a message..."
          style={styles.input}
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginLeft: 10,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 10,
  },
  messageRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 15,
  },
  messageAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginRight: 8,
  },
  messageBubble: {
    backgroundColor: "#f1f1f1",
    borderRadius: 8,
    padding: 10,
    maxWidth: "80%",
  },
  messageSender: { fontWeight: "bold", marginBottom: 2 },
  messageText: { fontSize: 14 },
  messageTime: { fontSize: 10, color: "#999", marginTop: 4 },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#eee",
    padding: 10,
    backgroundColor: "#fff",
  },
  attachmentButton: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 20,
    paddingHorizontal: 15,
  },
  sendButton: {
    marginLeft: 8,
    backgroundColor: "#6C47FF",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  sendButtonText: { color: "#fff", fontWeight: "bold" },
});
