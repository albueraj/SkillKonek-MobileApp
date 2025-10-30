import React, { useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { Picker } from "@react-native-picker/picker";
import { Ionicons } from "@expo/vector-icons";

export default function RegisterService({ navigation }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [birthDate, setBirthDate] = useState(new Date());
  const [showBirthDatePicker, setShowBirthDatePicker] = useState(false);
   const [selectedSkill, setSelectedSkill] = useState("");

  const [ownerImage, setOwnerImage] = useState(null);
  const [certificateImages, setCertificateImages] = useState([]);
  const [idImages, setIdImages] = useState([]);

  const [appointmentDate, setAppointmentDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const [employmentStatus, setEmploymentStatus] = useState(null);
  const [occupation, setOccupation] = useState("");

  // 📸 Owner Image Picker
  const pickOwnerImage = async () => {
    Alert.alert("Select Image Source", "Choose how to upload your photo", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Camera",
        onPress: async () => {
          const cameraPerm = await ImagePicker.requestCameraPermissionsAsync();
          if (!cameraPerm.granted)
            return Alert.alert("Permission denied", "Camera access is needed.");

          const result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [4, 4],
            quality: 1,
          });
          if (!result.canceled) setOwnerImage(result.assets[0].uri);
        },
      },
      {
        text: "Gallery",
        onPress: async () => {
          const galleryPerm =
            await ImagePicker.requestMediaLibraryPermissionsAsync();
          if (!galleryPerm.granted)
            return Alert.alert("Permission denied", "Gallery access is needed.");

          const result = await ImagePicker.launchImageLibraryAsync({
            allowsEditing: true,
            aspect: [4, 4],
            quality: 1,
          });
          if (!result.canceled) setOwnerImage(result.assets[0].uri);
        },
      },
    ]);
  };

  const removeOwnerImage = () => setOwnerImage(null);

  // 🪪 Shared Picker for Certificates or IDs
  const pickImages = async (type) => {
    const label =
      type === "cert" ? "Certificate(s)" : "Valid ID(s)";
    Alert.alert(`Select ${label} Source`, `Choose how to upload your ${label}`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Camera",
        onPress: async () => {
          const cameraPerm = await ImagePicker.requestCameraPermissionsAsync();
          if (!cameraPerm.granted)
            return Alert.alert("Permission denied", "Camera access is needed.");

          const result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [3, 2],
            quality: 1,
          });
          if (!result.canceled) {
            const uri = result.assets[0].uri;
            if (type === "cert")
              setCertificateImages((prev) => [...prev, uri]);
            else setIdImages((prev) => [...prev, uri]);
          }
        },
      },
      {
        text: "Gallery",
        onPress: async () => {
          const galleryPerm =
            await ImagePicker.requestMediaLibraryPermissionsAsync();
          if (!galleryPerm.granted)
            return Alert.alert("Permission denied", "Gallery access is needed.");

          const result = await ImagePicker.launchImageLibraryAsync({
            allowsMultipleSelection: true,
            quality: 1,
          });
          if (!result.canceled) {
            const uris = result.assets.map((a) => a.uri);
            if (type === "cert")
              setCertificateImages((prev) => [...prev, ...uris]);
            else setIdImages((prev) => [...prev, ...uris]);
          }
        },
      },
    ]);
  };

  const removeImage = (type, index) => {
    if (type === "cert")
      setCertificateImages((prev) => prev.filter((_, i) => i !== index));
    else setIdImages((prev) => prev.filter((_, i) => i !== index));
  };

  // 📅 Appointment Schedule
  const onDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      const newDate = new Date(
        selectedDate.getFullYear(),
        selectedDate.getMonth(),
        selectedDate.getDate(),
        appointmentDate.getHours(),
        appointmentDate.getMinutes()
      );
      setAppointmentDate(newDate);
      setShowTimePicker(true);
    }
  };

  const onTimeChange = (event, selectedTime) => {
    setShowTimePicker(false);
    if (selectedTime) {
      const newDate = new Date(
        appointmentDate.getFullYear(),
        appointmentDate.getMonth(),
        appointmentDate.getDate(),
        selectedTime.getHours(),
        selectedTime.getMinutes()
      );
      setAppointmentDate(newDate);
    }
  };

  // 📝 Validation
  const handleRegister = () => {
    if (!username.trim()) return Alert.alert("Error", "Username is required");
    if (!password.trim()) return Alert.alert("Error", "Password is required");
    if (password !== confirmPassword)
      return Alert.alert("Error", "Passwords do not match");
    if (!firstName.trim()) return Alert.alert("Error", "First name is required");
    if (!lastName.trim()) return Alert.alert("Error", "Last name is required");
    if (!email.trim()) return Alert.alert("Error", "Email is required");
    if (!contact.trim()) return Alert.alert("Error", "Contact No. is required");
    if (!birthDate) return Alert.alert("Error", "Birthdate is required");
    if (!ownerImage) return Alert.alert("Error", "Face photo is required");
    if (certificateImages.length === 0)
      return Alert.alert("Error", "At least one certificate is required");
    if (idImages.length === 0)
      return Alert.alert("Error", "At least one valid ID is required");
    if (!appointmentDate)
      return Alert.alert("Error", "Appointment schedule is required");
    if (!employmentStatus)
      return Alert.alert("Error", "Employment status is required");
    if (!occupation.trim())
      return Alert.alert("Error", "Occupation is required");

    Alert.alert("Success", "Worker registration successful!");
    navigation.navigate("Login");
  };

  // 🧱 UI
  return (
    <KeyboardAwareScrollView
      contentContainerStyle={styles.container}
      enableOnAndroid={true}
      extraScrollHeight={190}
       showsVerticalScrollIndicator={false}
    >

    {/*Header Title*/}
    
    
    
      {/* Basic Info */}
      <Text style={styles.infoHeader}>Personal Information</Text>


      <Text style={styles.label}>FIRST NAME</Text>
      <TextInput
        style={styles.input}
        value={firstName}
        onChangeText={setFirstName}
        placeholder="First name"
      />

      <Text style={styles.label}>LAST NAME</Text>
      <TextInput
        style={styles.input}
        value={lastName}
        onChangeText={setLastName}
        placeholder="Last name"
      />

      <Text style={styles.label}>USERNAME</Text>
      <TextInput
        style={styles.input}
        value={username}
        onChangeText={setUsername}
        placeholder="Enter username"
      />

       {/* Password */}
      <Text style={styles.label}>PASSWORD</Text>
      <View style={styles.passwordContainer}>
        <TextInput
          style={styles.passwordInput}
          placeholder="Enter your password"
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Ionicons
            name={showPassword ? "eye-off" : "eye"}
            size={22}
            color="#888"
          />
        </TouchableOpacity>
      </View>

      {/* Confirm Password */}
      <Text style={styles.label}>CONFIRM PASSWORD</Text>
      <View style={styles.passwordContainer}>
        <TextInput
          style={styles.passwordInput}
          placeholder="Re-enter your password"
          secureTextEntry={!showConfirmPassword}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />
        <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
          <Ionicons
            name={showConfirmPassword ? "eye-off" : "eye"}
            size={22}
            color="#888"
          />
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>EMAIL</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        placeholder="Enter email"
      />

      <Text style={styles.label}>CONTACT #</Text>
      <TextInput
        style={styles.input}
        value={contact}
        onChangeText={setContact}
        keyboardType="phone-pad"
        placeholder="Enter mobile number"
      />

      {/* Birthdate */}
      <Text style={styles.label}>BIRTHDATE</Text>
      <TouchableOpacity
        style={styles.input}
        onPress={() => setShowBirthDatePicker(true)}
      >
        <Text>{birthDate.toLocaleDateString()}</Text>
      </TouchableOpacity>
      {showBirthDatePicker && (
        <DateTimePicker
          value={birthDate}
          mode="date"
          display="default"
          onChange={(e, d) => {
            setShowBirthDatePicker(false);
            if (d) setBirthDate(d);
          }}
        />
      )}

       {/* Skill Dropdown */}
        <Text style={styles.skillHeader}>Skills & Verification</Text>

      <Text style={styles.label}>CHOOSE A SKILL</Text>
      <View style={styles.dropdown}>
        <Picker
          selectedValue={selectedSkill}
          onValueChange={(itemValue) => setSelectedSkill(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="Select a skill..." value="" />
          <Picker.Item label="Carpentry" value="carpentry" />
          <Picker.Item label="Plumbing" value="plumbing" />
          <Picker.Item label="Electrician" value="electrician" />
          <Picker.Item label="Tailoring" value="tailoring" />
          <Picker.Item label="Cooking" value="cooking" />
          <Picker.Item label="Driving" value="driving" />
          <Picker.Item label="Cleaning" value="cleaning" />
        </Picker>
      </View>


        {/* Owner Photo */}
<Text style={styles.label}>UPLOAD YOUR PHOTO</Text>
{ownerImage ? (
  <View style={styles.imageContainer}>
    <Image source={{ uri: ownerImage }} style={styles.facePreview} />
    <TouchableOpacity style={styles.removeIcon} onPress={removeOwnerImage}>
      <Text style={styles.removeIconText}>×</Text>
    </TouchableOpacity>
  </View>
) : (
  <TouchableOpacity style={styles.uploadButton} onPress={pickOwnerImage}>
    <Ionicons name="camera" size={20} color="#888" style={{ marginRight: 8 }} />
    <Text>Tap to Upload</Text>
  </TouchableOpacity>
)}

{/* Certificates */}
<Text style={styles.label}>UPLOAD CERTIFICATE(s)</Text>
<TouchableOpacity
  style={styles.uploadButton}
  onPress={() => pickImages("cert")}
>
  <Ionicons name="document-text" size={20} color="#888" style={{ marginRight: 8 }} />
  <Text>Tap to Upload</Text>
</TouchableOpacity>
<View style={{ flexDirection: "row", flexWrap: "wrap" }}>
  {certificateImages.map((uri, index) => (
    <View key={index} style={styles.imageContainer}>
      <Image source={{ uri }} style={styles.idPreview} />
      <TouchableOpacity
        style={styles.removeIconSmall}
        onPress={() => removeImage("cert", index)}
      >
        <Text style={styles.removeIconText}>×</Text>
      </TouchableOpacity>
    </View>
  ))}
</View>

{/* IDs */}
<Text style={styles.label}>UPLOAD VALID ID(s)</Text>
<TouchableOpacity
  style={styles.uploadButton}
  onPress={() => pickImages("id")}
>
  <Ionicons name="id-card" size={20} color="#888" style={{ marginRight: 8 }} />
  <Text>Tap to Upload</Text>
</TouchableOpacity>
<View style={{ flexDirection: "row", flexWrap: "wrap" }}>
  {idImages.map((uri, index) => (
    <View key={index} style={styles.imageContainer}>
      <Image source={{ uri }} style={styles.idPreview} />
      <TouchableOpacity
        style={styles.removeIconSmall}
        onPress={() => removeImage("id", index)}
      >
        <Text style={styles.removeIconText}>× </Text>
      </TouchableOpacity>
    </View>
  ))}
</View>

      {/* Schedule */}
      <Text style={styles.label}>APPOINTMENT SCHEDULE</Text>
      <TouchableOpacity
        style={styles.input}
        onPress={() => setShowDatePicker(true)}
      >
        <Text>{appointmentDate.toLocaleString()}</Text>
      </TouchableOpacity>
      {showDatePicker && (
        <DateTimePicker value={appointmentDate} mode="date" onChange={onDateChange} />
      )}
      {showTimePicker && (
        <DateTimePicker value={appointmentDate} mode="time" onChange={onTimeChange} />
      )}

      {/* Employment */}
      <Text style={styles.label}>ARE YOU EMPLOYED NOW?</Text>
      <View style={styles.dropdown}>
        <Picker
          selectedValue={employmentStatus}
          onValueChange={setEmploymentStatus}
        >
          <Picker.Item label="Select status..." value={null} />
          <Picker.Item label="Yes" value="yes" />
          <Picker.Item label="No" value="no" />
        </Picker>
      </View>

      <Text style={styles.label}>OCCUPATION</Text>
      <TextInput
        style={styles.input}
        value={occupation}
        onChangeText={setOccupation}
        placeholder="Enter your occupation"
      />

      <TouchableOpacity style={styles.loginButton} onPress={handleRegister}>
        <Text style={styles.registerText}>SUBMIT</Text>
      </TouchableOpacity>
    </KeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#fff",
    padding: 10,
    alignItems: "center",
  },
  infoHeader: {
    fontSize: 17,
    fontWeight: "700",
    color: "#444",
    alignSelf: "center",
    marginTop: 5,
    marginBottom: 10,
  },
  skillHeader: {
    fontSize: 17,
    fontWeight: "700",
    color: "#444",
    alignSelf: "center",
    marginTop: 50,
    marginBottom: 10,
  },
  label: {
    fontWeight: "bold",
    marginTop: 10,
    alignSelf: "flex-start",
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#a19f9fff",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginTop: 5,
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 8,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#a19f9fff",
    borderRadius: 8,
    padding: 15,
    marginTop: 6,
  },
  uploadButton: {
  width: "100%",
  borderWidth: 1,
  borderRadius: 8,
  borderColor: "#a19f9fff",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  padding: 15,
  marginTop: 10,
  },
  imageContainer: {
    position: "relative",
    margin: 8,
  },
  facePreview: {
    width: 100,
    height: 100,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#000",
  },
  idPreview: {
    width: 100,
    height: 100,
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 6,
  },
  removeIcon: {
    position: "absolute",
    top: 4,
    right: 4,
    backgroundColor: "red",
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  removeIconSmall: {
    position: "absolute",
    top: 4,
    right: 4,
    backgroundColor: "red",
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  removeIconText: {
    color: "#fff",
    fontSize: 14,
    lineHeight: 14,
  },
  dropdown: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#a19f9fff",
    borderRadius: 8,
    marginTop: 5,
  },
  loginButton: {
    width: "100%",
    padding: 15,
    borderRadius: 10,
    backgroundColor: "#ce4da3ff",
    borderColor: "#000",
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20,
  },
  registerText: {
    fontSize: 14,
    color: "#fff",
     fontWeight: "600",
  },
});
