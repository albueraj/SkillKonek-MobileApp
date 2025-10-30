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

export default function WorkerChatScreen({ route, navigation }) {
  const { client } = route.params || {};
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello, I’m on my way!", sender: "worker" },
    { id: 2, text: "Okay, thank you!", sender: "client" },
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
      const newMessage = { id: Date.now(), text: input, sender: "worker" };
      setMessages((prev) => [...prev, newMessage]);
      setInput("");
    }

    // Add image messages
    if (selectedImages.length > 0) {
      const imageMessages = selectedImages.map((uri) => ({
        id: Date.now() + Math.random(),
        image: uri,
        sender: "worker",
      }));
      setMessages((prev) => [...prev, ...imageMessages]);
      setSelectedImages([]);
    }

    // Simulate client reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, text: "Got it! See you soon.", sender: "client" },
      ]);
    }, 1500);
  }, [input, selectedImages]);

  // Pick multiple images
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
    const isWorker = item.sender === "worker";

    return (
      <View
        style={[styles.messageRow, isWorker ? styles.workerRow : styles.clientRow]}
      >
        <View
          style={[
            styles.messageBubble,
            isWorker ? styles.workerBubble : styles.clientBubble,
          ]}
        >
          {item.text && (
            <Text style={isWorker ? styles.workerText : styles.clientText}>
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
        <Text style={styles.headerTitle}>Chat with Client</Text>
      </View>

      {/* Client Info */}
      <View style={styles.clientBox}>
        <Image
          source={
            client?.photo
              ? { uri: client.photo }
              : require("../assets/default-profile.png")
          }
          style={styles.clientImage}
        />
        <View style={styles.clientInfo}>
          <Text style={styles.clientName}>{client?.name || "Client Name"}</Text>
          <Text style={styles.clientDetail}>Service: {client?.service}</Text>
          <Text style={styles.clientDetail}>Budget: {client?.budget}</Text>
          <Text style={styles.clientDetail}>Location: {client?.location}</Text>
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
  clientBox: {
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
  clientImage: { width: 60, height: 60, borderRadius: 30, marginRight: 12 },
  clientInfo: { flex: 1 },
  clientName: { fontSize: 16, fontWeight: "700", marginBottom: 3 },
  clientDetail: { fontSize: 14, color: "#555", marginBottom: 2 },
  chatContainer: { flex: 1 },
  messageRow: { flexDirection: "row", marginVertical: 4, paddingHorizontal: 20 },
  clientRow: { justifyContent: "flex-start" },
  workerRow: { justifyContent: "flex-end" },
  messageBubble: {
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 15,
    maxWidth: "75%",
  },
  clientBubble: { backgroundColor: "#EAEAEA" },
  workerBubble: { backgroundColor: "#c20884" },
  clientText: { color: "#000", fontSize: 15 },
  workerText: { color: "#fff", fontSize: 15 },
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
