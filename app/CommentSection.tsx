import React, { useState } from "react";
import { Button, FlatList, StyleSheet, Text, TextInput, View } from "react-native";

export default function CommentSection() {
  const [comments, setComments] = useState([
    { id: "1", text: "First comment! 🎉" },
    { id: "2", text: "Nice post 👍" },
  ]);
  const [input, setInput] = useState("");

  const addComment = () => {
    if (input.trim() === "") return;
    setComments([...comments, { id: Date.now().toString(), text: input }]);
    setInput("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Comments</Text>
      <FlatList
        data={comments}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Text style={styles.comment}>💬 {item.text}</Text>}
      />
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Add a comment..."
        />
        <Button title="Post" onPress={addComment} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, marginTop: 40 },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  comment: { padding: 8, backgroundColor: "#f0f0f0", borderRadius: 5, marginVertical: 4 },
  inputRow: { flexDirection: "row", alignItems: "center", marginTop: 10 },
  input: { flex: 1, borderWidth: 1, borderColor: "#ccc", borderRadius: 5, padding: 10, marginRight: 10 },
});