import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import RegisterCommunity from "./RegisterCommunity";
import RegisterService from "./RegisterService";

export default function Register({ navigation }) {
  const [activeTab, setActiveTab] = useState("community");

  return (
    <View style={styles.container}>
      {/* Toggle Tabs */}
      <View style={styles.segmentContainer}>
        <TouchableOpacity
          style={[
            styles.segmentButton,
            activeTab === "service" && styles.activeSegment,
          ]}
          onPress={() => setActiveTab("service")}
        >
          <Text
            style={[
              styles.segmentText,
              activeTab === "service" && styles.activeSegmentText,
            ]}
          >
            Service Provider
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.segmentButton,
            activeTab === "community" && styles.activeSegment,
          ]}
          onPress={() => setActiveTab("community")}
        >
          <Text
            style={[
              styles.segmentText,
              activeTab === "community" && styles.activeSegmentText,
            ]}
          >
            Community Member
          </Text>
        </TouchableOpacity>
      </View>

      {/* Active Form */}
      <View style={styles.formContainer}>
        {activeTab === "service" ? (
          <RegisterService navigation={navigation} />
        ) : (
          <RegisterCommunity navigation={navigation} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 20,
  },
  segmentContainer: {
    flexDirection: "row",
    backgroundColor: "#f0f0f0",
    marginHorizontal: 20,
    borderRadius: 30,
    padding: 5,
  },
  segmentButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 25,
  },
  segmentText: {
    color: "#555",
    fontWeight: "600",
    fontSize: 14,
  },
  activeSegment: {
    backgroundColor: "#f70d82",
  },
  activeSegmentText: {
    color: "#fff",
    fontWeight: "700",
  },
  formContainer: {
    flex: 1,
    padding: 20,
  },
});
