import React, { useState } from "react";
import { Button, FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import CommentSection from "./CommentSection";

export default function index() {
  const [messages, setMessages] = useState([
    { id: "1", text: "Hello! I'm your chatbot 🤖", sender: "bot" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (input.trim() === "") return;

    const userMessage = { id: Date.now().toString(), text: input, sender: "user" };
    setMessages([...messages, userMessage]);

    // fake bot reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: Date.now().toString(), text: "I got your message 👍", sender: "bot" },
      ]);
    }, 1000);

    setInput("");
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={item.sender === "user" ? styles.user : styles.bot}>
            {item.text}
          </Text>
        )}
      />
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Type a message..."
        />
        <Button title="Send" onPress={sendMessage} />
      </View>
      <CommentSection/>
    </View>
    
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  bot: { alignSelf: "flex-start", backgroundColor: "#eee", padding: 10, borderRadius: 5, marginVertical: 5 },
  user: { alignSelf: "flex-end", backgroundColor: "#007AFF", color: "#fff", padding: 10, borderRadius: 5, marginVertical: 5 },
  inputRow: { flexDirection: "row", alignItems: "center", marginTop: 10 },
  input: { flex: 1, borderWidth: 1, borderColor: "#ccc", borderRadius: 5, padding: 10, marginRight: 10 },
});