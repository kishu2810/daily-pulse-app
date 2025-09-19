import { RootState } from "@/store/store";
import { useRouter } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import {  useSelector } from "react-redux";

const HomeScreen: React.FC = () => {
  const router = useRouter();
  const user = useSelector((state: RootState) => state.auth.user);


  return (
    <View style={styles.container}>
      <View style={styles.profileContainer}>
        <Image source={{ uri: "https://cdn-icons-png.flaticon.com/512/4140/4140048.png" }} style={styles.avatar} />
        <View>
          <Text style={styles.name}>{user?.name}</Text>
          <Text style={styles.details}>{`${24}, ${'Female'}`}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Image
          source={require('./../../../assets/images/questionnaire.jpg')}
          style={styles.cardImage}
          resizeMode={"cover"}
        />
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>Daily Questionnaire</Text>
          <Text style={styles.cardSubtitle}>
            Complete your daily questionnaire to track your progress and get
            personalized insights.
          </Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push("/home/questionnaire")}
          >
            <Text style={styles.buttonText}>Start Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    padding: 16,
  },
  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 12,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },
  details: {
    fontSize: 14,
    color: "#aaa",
  },
  card: {
    backgroundColor: "#111",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  cardImage: {
    width: "100%",
    height: 120,
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: "#f5f5f5",
  },
  cardContent: {
    flexDirection: "column",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 6,
  },
  cardSubtitle: {
    fontSize: 14,
    color: "#ccc",
    marginBottom: 16,
  },
  button: {
    backgroundColor: "limegreen",
    paddingVertical: 12,
    borderRadius: 30,
    alignItems: "center",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
});
