import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";

export default function Chat({ route, navigation }) {
  const { worker } = route.params || {};
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! Are you available today?", sender: "client" },
    { id: 2, text: "Yes, I’m on standby. What time?", sender: "worker" },
  ]);
  const [input, setInput] = useState("");
  const [selectedImages, setSelectedImages] = useState([]);
  const flatListRef = useRef(null);

  useEffect(() => {
    flatListRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  // Send text + attached images
  const handleSend = useCallback(() => {
    if (!input.trim() && selectedImages.length === 0) return;

    // Add text message
    if (input.trim()) {
      const newMessage = { id: Date.now(), text: input, sender: "client" };
      setMessages((prev) => [...prev, newMessage]);
      setInput("");
    }

    // Add image messages
    if (selectedImages.length > 0) {
      const imageMessages = selectedImages.map((uri) => ({
        id: Date.now() + Math.random(),
        image: uri,
        sender: "client",
      }));
      setMessages((prev) => [...prev, ...imageMessages]);
      setSelectedImages([]);
    }

    // Simulate worker reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, text: "Got it! I’ll be there soon.", sender: "worker" },
      ]);
    }, 1500);
  }, [input, selectedImages]);

  // Pick multiple images (Messenger-style)
  const handlePickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      quality: 0.7,
    });

    if (!result.canceled) {
      const uris = result.assets.map((asset) => asset.uri);
      setSelectedImages((prev) => [...prev, ...uris]);
    }
  };

  // Remove selected image
  const handleRemoveImage = (uri) => {
    setSelectedImages((prev) => prev.filter((img) => img !== uri));
  };

  // Render message bubbles
  const renderMessage = ({ item }) => {
    const isClient = item.sender === "client";

    return (
      <View
        style={[styles.messageRow, isClient ? styles.clientRow : styles.workerRow]}
      >
        <View
          style={[
            styles.messageBubble,
            isClient ? styles.clientBubble : styles.workerBubble,
          ]}
        >
          {item.text && (
            <Text style={isClient ? styles.clientText : styles.workerText}>
              {item.text}
            </Text>
          )}
          {item.image && (
            <Image
              source={{ uri: item.image }}
              style={styles.messageImage}
              resizeMode="cover"
            />
          )}
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Chat with Worker</Text>
      </View>

      {/* Worker Info */}
      <View style={styles.workerBox}>
        <Image
          source={
            worker?.photo
              ? { uri: worker.photo }
              : require("../assets/default-profile.png")
          }
          style={styles.workerImage}
        />
        <View style={styles.workerInfo}>
          <Text style={styles.workerName}>{worker?.name || "Worker Name"}</Text>
          <Text style={styles.workerDetail}>Service: {worker?.skill || "N/A"}</Text>
          <Text style={styles.workerDetail}>Rate: ₱{worker?.rate || "—"}</Text>
          <Text style={styles.workerDetail}>
            Location: {worker?.location || "Unknown"}
          </Text>
        </View>
      </View>

      {/* Chat Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderMessage}
        style={styles.chatContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />

      {/* Selected Images Preview */}
      {selectedImages.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.previewContainer}
        >
          {selectedImages.map((uri) => (
            <View key={uri} style={styles.previewBox}>
              <Image source={{ uri }} style={styles.previewImage} />
              <TouchableOpacity
                onPress={() => handleRemoveImage(uri)}
                style={styles.removeButton}
              >
                <Ionicons name="close-circle" size={22} color="#fff" />
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      )}

      {/* Input */}
      <View style={styles.inputWrapper}>
        <TextInput
          placeholder="Type a message..."
          style={styles.input}
          value={input}
          onChangeText={setInput}
          onSubmitEditing={handleSend}
        />

        <TouchableOpacity onPress={handlePickImage} style={styles.imageButton}>
          <Ionicons name="image-outline" size={24} color="#c20884" />
        </TouchableOpacity>

        <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
          <Ionicons name="send" size={22} color="#fff" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9F9F9", paddingTop: 60 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  headerTitle: { fontSize: 18, fontWeight: "700", marginLeft: 12, color: "#333" },
  workerBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginHorizontal: 20,
    marginBottom: 15,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  workerImage: { width: 60, height: 60, borderRadius: 30, marginRight: 12 },
  workerInfo: { flex: 1 },
  workerName: { fontSize: 16, fontWeight: "700", marginBottom: 3 },
  workerDetail: { fontSize: 14, color: "#555", marginBottom: 2 },
  chatContainer: { flex: 1 },
  messageRow: { flexDirection: "row", marginVertical: 4, paddingHorizontal: 20 },
  clientRow: { justifyContent: "flex-end" },
  workerRow: { justifyContent: "flex-start" },
  messageBubble: {
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 15,
    maxWidth: "75%",
  },
  clientBubble: { backgroundColor: "#c20884" },
  workerBubble: { backgroundColor: "#EAEAEA" },
  clientText: { color: "#fff", fontSize: 15 },
  workerText: { color: "#000", fontSize: 15 },
  messageImage: { width: 150, height: 150, borderRadius: 12, marginTop: 5 },

  previewContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  previewBox: {
    position: "relative",
    marginRight: 8,
  },
  previewImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  removeButton: {
    position: "absolute",
    top: 4,
    right: 4,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 12,
    padding: 2,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 15,
    paddingHorizontal: 8,
    paddingVertical: 8,
    marginHorizontal: 20,
    marginVertical: 10,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    marginBottom: 15,
  },
  input: { flex: 1, fontSize: 15, paddingHorizontal: 12 },
  sendButton: {
    backgroundColor: "#c20884",
    borderRadius: 20,
    padding: 10,
    marginLeft: 5,
  },
  imageButton: { padding: 8, marginRight: 5 },
});
