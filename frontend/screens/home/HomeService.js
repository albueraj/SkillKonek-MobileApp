import React, { useState } from "react";
import {View,Text,TextInput,TouchableOpacity,ScrollView,StyleSheet,} from "react-native";

export default function HomeService() {
  const [jobs, setJobs] = useState({
    Plumbing: { rate: "₱100", description: "", isAvailable: true },
    Electrical: { rate: "₱200", description: "", isAvailable: false },
  });

  const [selectedJob, setSelectedJob] = useState(null);
  const [editingRate, setEditingRate] = useState(false);
  const [editingDesc, setEditingDesc] = useState(false);
  const [tempRate, setTempRate] = useState("");
  const [tempDesc, setTempDesc] = useState("");

  const [selectedTab, setSelectedTab] = useState("All");
  const [appointments] = useState([
    
    {
      id: 1,
      client: "Juan Dela Cruz",
      contact: "09123456789",
      address: "123 Sampaloc, Manila",
      type: "Plumbing",
      date: "2025-09-06",
      time: "10:00 AM",
      description: "Leaking faucet in the kitchen.",
      status: "Confirmed",
    },
    {
      id: 2,
      client: "Maria Santos",
      contact: "09987654321",
      address: "456 Sta. Mesa, Manila",
      type: "Electrical",
      date: "2025-09-07",
      time: "2:00 PM",
      description: "Fix broken outlet in living room.",
      status: "Pending",
    },
  ]);

  const toggleAvailability = () => {
    setJobs((prev) => ({
      ...prev,
      [selectedJob]: {
        ...prev[selectedJob],
        isAvailable: !prev[selectedJob].isAvailable,
      },
    }));
  };

  const handleEdit = () => {
    setTempRate(jobs[selectedJob].rate.replace("₱", ""));
    setTempDesc(jobs[selectedJob].description);
    setEditingRate(true);
    setEditingDesc(true);
  };

  const handleSave = () => {
    setJobs((prev) => ({
      ...prev,
      [selectedJob]: {
        ...prev[selectedJob],
        rate: "₱" + tempRate.replace(/\D/g, ""),
        description: tempDesc,
      },
    }));
    setEditingRate(false);
    setEditingDesc(false);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Job Selection */}
      <View style={styles.row}>
        {Object.keys(jobs).map((job) => (
          <TouchableOpacity
            key={job}
            style={[
              styles.skillBtn,
              selectedJob === job && styles.activeSkillBtn,
            ]}
            onPress={() => setSelectedJob(job)}
          >
            <Text>{job}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Job Details */}
      {selectedJob && (
        <>
          {/* Availability Toggle */}
          <TouchableOpacity
            style={[
              styles.availabilityBtn,
              jobs[selectedJob].isAvailable
                ? styles.available
                : styles.notAvailable,
            ]}
            onPress={toggleAvailability}
          >
            <Text style={styles.availabilityText}>
              {jobs[selectedJob].isAvailable ? "I'm Available" : "Not Available"}
            </Text>
          </TouchableOpacity>

          {/* Hourly Rate */}
          <Text style={styles.label}>HOURLY RATE:</Text>
          {editingRate ? (
            <TextInput
              style={styles.input}
              value={tempRate}
              onChangeText={setTempRate}
              keyboardType="numeric"
            />
          ) : (
            <Text style={styles.rateText}>{jobs[selectedJob].rate}</Text>
          )}

          {/* Description */}
      <Text style={styles.label}>DESCRIPTION:</Text>
      {editingDesc ? (
        <TextInput
          style={[styles.input, { height: 100, textAlignVertical: "top" }]}
          value={tempDesc}
          onChangeText={setTempDesc}
          multiline
        />
      ) : (
        <Text style={[styles.rateText, { height: 100, textAlignVertical: "top" }]}>
          {jobs[selectedJob].description || "Enter description..."}
        </Text>
      )}

          {/* Edit / Save Buttons */}
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.descBtn} onPress={handleEdit}>
              <Text style={styles.descText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.descBtn} onPress={handleSave}>
              <Text style={styles.descText}>Save</Text>
            </TouchableOpacity>
          </View>
        </>
      )}

      {/* Appointments Section */}
      <Text style={styles.sectionTitle}>APPOINTMENTS</Text>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {["All", "Confirmed", "Pending", "Completed"].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, selectedTab === tab && styles.activeTab]}
            onPress={() => setSelectedTab(tab)}
          >
            <Text
              style={[
                styles.tabText,
                selectedTab === tab && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

     {/* Appointment Cards */}
{appointments
  .filter((appt) => selectedTab === "All" || appt.status === selectedTab)
  .map((appt) => (
    <View key={appt.id} style={styles.appointmentCard}>
      <View style={styles.row}>
        {/* Left Side */}
        <View style={styles.leftSide}>
          <View style={styles.profilePlaceholder} />
          <Text style={styles.name}>{appt.client}</Text>
          <Text style={styles.subText}>{appt.contact}</Text>
          <Text style={styles.subText}>Address: {appt.address}</Text>
          <Text style={styles.subText}>Type of Work: {appt.type}</Text>
          <Text style={styles.subText}>Date: {appt.date}</Text>
          <Text style={styles.subText}>Time: {appt.time}</Text>
        </View>

        {/* Right Side */}
        <View style={styles.rightSide}>
          <Text style={styles.problemText}>{appt.description}</Text>
        </View>
      </View>

      {/* Status Badge */}
      <Text
        style={[
          styles.status,
          appt.status === "Pending" && styles.pending,
          appt.status === "In Progress" && styles.inProgress,
          appt.status === "Confirmed" && styles.confirmed,
          appt.status === "Completed" && styles.completed,
        ]}
      >
        {appt.status}
      </Text>
    </View>
  ))}
</ScrollView>
);
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },
  skillBtn: {
    flex: 1,
    borderWidth: 1,
    padding: 10,
    margin: 5,
    borderRadius: 8,
    alignItems: "center",
  },
  activeSkillBtn: { backgroundColor: "#cde" },
  availabilityBtn: {
    padding: 12,
    borderRadius: 8,
    marginVertical: 10,
    alignItems: "center",
  },
  available:{ backgroundColor: "#4CAF50" },
  notAvailable: { backgroundColor: "#F44336" },
  availabilityText: { color: "#fff", fontWeight: "bold" },

  label:{ marginTop: 15, fontWeight: "bold" },
  rateText: { fontSize: 18, fontWeight: "bold", marginVertical: 5 },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginVertical: 5,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 10,
  },
  descBtn: {
    backgroundColor: "#ffffffff",
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    width: "45%",
    alignItems: "center",
  },
  descText: { 
  color: "#000",
  fontWeight: "bold",
  },
  sectionTitle: {
  fontWeight: "bold",
  fontSize: 16, 
  marginBottom: 10, 
  marginTop: 20 
  },

  tabsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 10,
    borderBottomWidth: 1,
    borderColor: "#ccc",
    paddingBottom: 5,
  },
  tab: { paddingVertical: 5, paddingHorizontal: 10 },
  tabText: { fontSize: 14, color: "#555" },
  activeTab: { borderBottomWidth: 2, borderColor: "black" },
  activeTabText: { fontWeight: "bold", color: "black" },
  appointmentCard: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    backgroundColor: "#fff",
  },
  leftSide: { flex: 1, marginRight: 10 },
  rightSide: { flex: 1, justifyContent: "center" },
  profilePlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#ccc",
    marginBottom: 8,
  },
  name: { fontWeight: "bold", fontSize: 15 },
  subText: { fontSize: 12, color: "gray" },
  problemText: { fontSize: 13, lineHeight: 18 },
  status: {
  marginTop: 8,
  fontWeight: "bold",
  fontSize: 13,
  alignSelf: "flex-start",
  paddingHorizontal: 10,
  paddingVertical: 4,
  borderRadius: 6,
  color: "#fff",
},

// Specific colors
pending: { backgroundColor: "#FFC107" },     // Yellow
inProgress: { backgroundColor: "#007BFF" }, // Blue
confirmed: { backgroundColor: "#28A745" },  // Green
completed: { backgroundColor: "#6F42C1" },  // Purple
});
