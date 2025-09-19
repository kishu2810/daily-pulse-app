import { useNetworkStatus } from "@/hooks/useNetworkStatus";
import { auth, db } from "@/storage/firebase";
import { saveUser } from "@/storage/secureStore";
import { setUser } from "@/store/slices/authSlice";
import { isValidEmail } from "@/utils/validators";
import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import React, { useState } from "react";
import {
  Alert,
  Dimensions,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch } from "react-redux";

const { height: screenHeight } = Dimensions.get("window");

export default function SignupScreen() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const isOnline = useNetworkStatus();

  const handleSignup = async () => {
    if (!name || !email || !password)
      return Alert.alert("Error", "All fields required");
    if (!isValidEmail(email)) return Alert.alert("Error", "Invalid email");
    if (password.length < 6)
      return Alert.alert("Error", "Password must be 6+ chars");
    if (!isOnline) {
      Alert.alert("No internet connection.");
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      const userData = { uid: user.uid, name, email };

      await setDoc(doc(db, "users", user.uid), userData);

      dispatch(setUser(userData));
      await saveUser(userData);
      router.replace("/(tabs)/home");
    } catch (err: any) {
      if (err.code === "auth/email-already-in-use") {
        console.log("That email address is already in use!");
        Alert.alert("Signup Failed", "That email address is already in use!");
      } else if (err.code === "auth/invalid-email") {
        console.log("That email address is invalid!");
        Alert.alert("Signup Failed", "That email address is invalid!");
      } else {
        Alert.alert("Signup Failed", err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={[styles.topContainer, { marginTop: screenHeight * 0.25 }]}>
        <Text style={styles.title}>Daily Pulse</Text>
        <Text style={styles.titlesub}>Create your account</Text>

        <TextInput
          style={styles.input}
          placeholder="Name"
          value={name}
          onChangeText={setName}
          placeholderTextColor="#888"
        />
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          placeholderTextColor="#888"
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholderTextColor="#888"
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleSignup}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? "Signing up..." : "Sign Up"}
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={() => router.push("/login")}
        style={{ marginBottom: 30 }}
      >
        <Text style={styles.linkText}>Already have an account? Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
    paddingHorizontal: 20,
    justifyContent: "space-between",
  },
  topContainer: {
    width: "100%",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
    color: "white",
    textAlign: "center",
  },
  titlesub: {
    fontSize: 18,
    marginBottom: 30,
    color: "white",
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#444",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    color: "white",
    backgroundColor: "#222",
  },
  button: {
    backgroundColor: "limegreen",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  linkText: { color: "#007bff", textAlign: "center", marginBottom: 20 },
});
