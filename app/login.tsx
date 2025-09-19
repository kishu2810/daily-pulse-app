import { useNetworkStatus } from "@/hooks/useNetworkStatus";
import { auth, db } from "@/storage/firebase";
import { saveUser } from "@/storage/secureStore";
import { setUser } from "@/store/slices/authSlice";
import { isValidEmail } from "@/utils/validators";
import { useRouter } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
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

export default function LoginScreen() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const isOnline = useNetworkStatus();
  console.log(isOnline);

  const handleLogin = async () => {
    if (!email || !password)
      return Alert.alert("Error", "Email & password required");
    if (!isValidEmail(email)) return Alert.alert("Error", "Invalid email");
    if (password.length < 6)
      return Alert.alert("Error", "Password must be 6+ chars");
    if (!isOnline) {
      Alert.alert("No internet connection");
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;
      const docSnap = await getDoc(doc(db, "users", user.uid));
      const userData = docSnap.exists()
        ? docSnap.data()
        : { uid: user.uid, email: user.email };
      dispatch(setUser(userData));
      await saveUser(userData);
      router.replace("/(tabs)/home");
    } catch (err: any) {
      if (err.code === "auth/email-already-in-use") {
        Alert.alert("Login Failed", "That email address is already in use!");
      } else if (err.code === "auth/invalid-email") {
        Alert.alert("Login Failed", "That email address is invalid!");
      } else {
        Alert.alert("Login Failed", err.message);
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={[styles.topContainer, { marginTop: screenHeight * 0.25 }]}>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.titlesub}>Log in to continue your journey</Text>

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
          onPress={handleLogin}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? "Logging in..." : "Login"}
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={() => router.push("/signup")}
        style={{ marginBottom: 30 }}
      >
        <Text style={styles.linkText}>Don’t have an account? Sign up</Text>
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
