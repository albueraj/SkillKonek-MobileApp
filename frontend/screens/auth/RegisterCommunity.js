import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView,KeyboardAvoidingView, Image, Alert, Platform,} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { Ionicons } from "@expo/vector-icons";

export default function CommunityRegister({ navigation }) {

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [contact, setContact] = useState("");
  const [otherContact, setOtherContact] = useState('');
  const [address, setAddress] = useState('');
  const [birthdate, setBirthdate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [idImages, setIdImages] = useState([]);
  const [ownerImage, setOwnerImage] = useState(null);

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

  // 🪪 Shared Picker for IDs
    const pickIdImages = async () => {
  Alert.alert("Select ID Source", "Choose how to upload your Valid ID(s)", [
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
          setIdImages((prev) => [...prev, uri]);
        }
      },
    },
    {
      text: "Gallery",
      onPress: async () => {
        const galleryPerm = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!galleryPerm.granted)
          return Alert.alert("Permission denied", "Gallery access is needed.");

        const result = await ImagePicker.launchImageLibraryAsync({
          allowsMultipleSelection: true,
          quality: 1,
        });
        if (!result.canceled) {
          const uris = result.assets.map((a) => a.uri);
          setIdImages((prev) => [...prev, ...uris]);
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

  // Register handler
   const handleRegister = () => {
    // Validation for required fields
    if (!username.trim()) return Alert.alert("Error", "Username is required");
    if (!password.trim()) return Alert.alert("Error", "Password is required");
    if (!confirmPassword.trim())
      return Alert.alert("Error", "Confirm password is required");
    if (password !== confirmPassword)
      return Alert.alert("Error", "Passwords do not match");
    if (!firstName.trim()) return Alert.alert("Error", "First name is required");
    if (!lastName.trim()) return Alert.alert("Error", "Last name is required");
    if (!email.trim()) return Alert.alert("Error", "Email is required");
    if (!contact.trim()) return Alert.alert("Error", "Contact No. is required");
    if (!birthdate) return Alert.alert("Error", "Birthdate is required");
    if (!address.trim()) return Alert.alert("Error", "Address is required");
    if (!ownerImage) return Alert.alert("Error", "Face photo is required");
    if (idImages.length === 0)
    return Alert.alert("Error", "At least one valid ID is required");

    // If all good
    Alert.alert("Success", "Registration successful!");
    navigation.navigate("Login");
  };

  return (

     <KeyboardAwareScrollView
  contentContainerStyle={styles.container}
  enableOnAndroid={true}
  extraScrollHeight={20} // pushes content up a bit more
  keyboardShouldPersistTaps="handled"
   showsVerticalScrollIndicator={false}
   >


 {/*Header Title*/}


   


  {/* First & Last Name */}
    
    <Text style={styles.infoHeader}>Personal Information</Text>

          <Text style={styles.label}>FIRST NAME</Text>
          <TextInput 
            style={styles.input} 
            placeholder="First name" 
            value={firstName}
            onChangeText={setFirstName}
          />
   
          <Text style={styles.label}>LAST NAME</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Last name"
            value={lastName}
            onChangeText={setLastName}
          />

      {/* Username */}
      <Text style={styles.label}>USERNAME</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Enter username"
        value={username}
        onChangeText={setUsername}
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
       
    

      {/* Email */}
      <Text style={styles.label}>EMAIL</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Enter email" 
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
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
      <TouchableOpacity style={styles.input} onPress={() => setShowDatePicker(true)}>
        <Text>{birthdate.toLocaleDateString()}</Text>
      </TouchableOpacity>
      {showDatePicker && (
        <DateTimePicker
          value={birthdate}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setShowDatePicker(false);
            if (selectedDate) setBirthdate(selectedDate);
          }}
        />
      )}

      {/* Other Contact */}
      <Text style={styles.label}>OTHER CONTACT</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Messenger, Viber, etc."
        value={otherContact}
        onChangeText={setOtherContact}
      />

      {/* Address */}
      <Text style={styles.label}>ADDRESS</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Enter address" 
        value={address}
        onChangeText={setAddress}
      />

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

{/* IDs */}
<Text style={styles.label}>UPLOAD VALID ID(s)</Text>
<TouchableOpacity
  style={styles.uploadButton}
  onPress={() => pickIdImages("id")}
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
        <Text style={styles.removeIconText}>×</Text>
      </TouchableOpacity>
    </View>
  ))}
</View>

      {/* Register Button */}
      <TouchableOpacity style={styles.loginButton} onPress={handleRegister}>
        <Text style={styles.registerText}>SUBMIT</Text>
      </TouchableOpacity>
      </KeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 10,
  },
  infoHeader: {
    fontSize: 17,
    fontWeight: "700",
    color: "#444",
    alignSelf: "center",
    marginTop: 5,
    marginBottom: 10,
  },
  label: {
    alignSelf: 'flex-start',
    fontWeight: 'bold',
    marginTop: 10,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#a19f9fff',
    borderRadius: 8,
    padding: 15,
    marginTop: 5,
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
  row: {
    flexDirection: 'row',
    width: '100%',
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
removeText: {
  color: 'white',
  fontWeight: 'bold',
},
imageWrapper: {
  position: 'relative',
  marginRight: 10,
},
previewContainer: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  marginTop: 10,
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