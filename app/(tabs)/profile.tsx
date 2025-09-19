import { useNetworkStatus } from "@/hooks/useNetworkStatus";
import { auth, db } from "@/storage/firebase";
import { saveUser } from "@/storage/secureStore";
import { clearUser, setUser } from "@/store/slices/authSlice";
import { RootState } from "@/store/store";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import { doc, updateDoc } from "firebase/firestore";
import React, { useState } from "react";
import { ActivityIndicator, Alert, Dimensions, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
const isOnline = useNetworkStatus();

const { height: screenHeight } = Dimensions.get("window");

export default function ProfileScreen() {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const router = useRouter();
  const [name, setName] = useState(user?.name);
  const [loading, setLoading] = useState(false);

 

  const updateProfile = async () => {
    if (!name.trim()) return Alert.alert("Error", "Name cannot be empty");
    if (!isOnline) {
      Alert.alert("No internet connection. Cannot fetch questionnaire.");
      setLoading(false);
      return;
    }
    try {
      setLoading(true)
      await updateDoc(doc(db, "users", user!.uid), { name });
      dispatch(setUser({ ...user!, name }));
      await saveUser({ ...user!, name });
      setLoading(false);
      Alert.alert("Success", "Profile updated!");
    } catch (err: any) {
      setLoading(false);
      Alert.alert("Error", err.message);
    }
  };

  const logout = async () => {
    if (!isOnline) {
      Alert.alert("No internet connection. Cannot fetch questionnaire.");
      setLoading(false);
      return;
    }
    try {
      await signOut(auth);
      dispatch(clearUser());
      await saveUser(null);
      router.replace("/login");
    } catch (err: any) {
      Alert.alert("Error", err.message);
    }
  };
  console.log('user', user);

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <MaterialIcons name="account-circle" size={120} color="#888" />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Enter your name"
          placeholderTextColor="#aaa"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={user?.email || ""}
          editable={false}           
          selectTextOnFocus={false}   
          placeholder="Email"
          placeholderTextColor="#aaa"
        />
      </View>

      <TouchableOpacity style={[
        styles.updateButton,
        name === user?.name && { backgroundColor: "#555" }, 
      ]} onPress={updateProfile}
        disabled={name === user?.name}>
        <Text style={styles.buttonText}>Update Profile</Text>
      </TouchableOpacity>

      <View style={{ flex: 1, justifyContent: "flex-end", marginBottom: 30 }}>
        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
      {loading && (
        <View
          style={{
            ...StyleSheet.absoluteFillObject, 
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0,0,0,0.2)', 
          }}
          pointerEvents="none" 
        >
          <ActivityIndicator size="large" color="limegreen" />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#000" },
  iconContainer: { alignItems: "center", marginVertical: 30 },
  inputContainer: { marginVertical: 10 },
  label: { color: "#aaa", marginBottom: 5 },
  text: { color: "#fff", fontSize: 16 },
  input: {
    borderWidth: 1,
    borderColor: "#555",
    padding: 10,
    borderRadius: 8,
    color: "#fff",
    backgroundColor: "#111",
  },
  updateButton: {
    backgroundColor: "limegreen",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  logoutButton: {
    backgroundColor: "red",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  logoutText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
