import { useNetworkStatus } from "@/hooks/useNetworkStatus";
import { db } from "@/storage/firebase";
import { RootState } from "@/store/store";
import { formatOption } from "@/utils/validators";
import { MaterialIcons } from "@expo/vector-icons";
import { doc, getDoc, setDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSelector } from "react-redux";

interface Option {
  id: number;
  value: string;
}

interface Question {
  id: number;
  question: string;
  type: "text" | "single_choice" | "multi_choice";
  questionOptions?: Option[];
}

interface Section {
  id: number;
  title: string;
  questions: Question[];
}

const QuestionnaireScreen: React.FC = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const [sections, setSections] = useState<Section[]>([]);
  const [answers, setAnswers] = useState<Record<number, string | string[]>>({});
  const [loading, setLoading] = useState(true);
  const isOnline = useNetworkStatus();

  const darkColors = {
    background: "#000",
    text: "#fff",
    border: "#444",
    optionBorder: "#555",
    optionSelectedBg: "#222",
    optionSelectedBorder: "limegreen",
  };

  useEffect(() => {
    const fetchData = async () => {
      if (!isOnline) {
        Alert.alert("No internet connection. Cannot fetch questionnaire.");
        setLoading(false);
        return;
      }

      try {
        const res = await fetch("https://dummyjson.com/c/a67f-05a6-4cbd-9a19");
        const data = await res.json();

        const formattedSections: Section[] = data.data.sections.map(
          (section: any) => ({
            id: section.id,
            title: section.title,
            questions: section.questions.map((q: any) => ({
              id: q.id,
              question: q.question,
              type: q.type,
              questionOptions: q.questionOptions?.map((opt: any) => ({
                id: opt.id,
                value: opt.value,
              })),
            })),
          })
        );

        setSections(formattedSections);
        // if (user) {
        //   const uid = user.uid;
        //   const today = new Date().toISOString().split("T")[0];
        //   const docRef = doc(db, "users", uid, "answers", today);
        //   const docSnap = await getDoc(docRef);

        //   if (docSnap.exists()) {
        //     const savedAnswers = docSnap.data().answers || {};
        //     setAnswers(savedAnswers); 
        //     Alert.alert("Info", "Saved answers found and loaded.");
        //   } else {
        //     console.log("No saved answers found for today.");
        //   }
        // }
      } catch (error) {
        console.error("Failed to fetch questionnaire:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleChange = (questionId: number, value: string) => {
    console.log("questionId", questionId);

    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const toggleMultiChoice = (questionId: number, value: string) => {
    setAnswers((prev) => {
      const current = (prev[questionId] as string[]) || [];
      const updated = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...prev, [questionId]: updated };
    });
  };

  const renderOption =
    (question: Question) =>
    ({ item }: { item: Option }) => {
      const selected =
        question.type === "single_choice"
          ? answers[question.id] === item.value
          : (answers[question.id] as string[])?.includes(item.value);

      return (
        <TouchableOpacity
          onPress={() =>
            question.type === "single_choice"
              ? handleChange(question.id, item.value)
              : toggleMultiChoice(question.id, item.value)
          }
          style={[
            styles.optionContainer,
            {
              flexDirection: "row",
              alignItems: "center",
              marginRight: 16,
              borderColor: selected
                ? darkColors.optionSelectedBorder
                : darkColors.optionBorder,
              backgroundColor: selected ? darkColors.optionSelectedBg : "#111",
            },
          ]}
        >
          <MaterialIcons
            name={
              question.type === "single_choice"
                ? selected
                  ? "radio-button-checked"
                  : "radio-button-unchecked"
                : selected
                ? "check-box"
                : "check-box-outline-blank"
            }
            size={24}
            color={selected ? "limegreen" : "#888"}
          />
          <Text style={[styles.optionText, { color: darkColors.text }]}>
            {formatOption(item.value)}
          </Text>
        </TouchableOpacity>
      );
    };

  const renderQuestion = ({ item: question }: { item: Question }) => (
    <View style={styles.questionContainer}>
      <Text style={[styles.questionText, { color: darkColors.text }]}>
        {question.question}
      </Text>

      {question.type === "text" && (
        <TextInput
          style={[
            styles.input,
            {
              borderColor: darkColors.border,
              color: darkColors.text,
              backgroundColor: "#111",
            },
          ]}
          value={(answers[question.id] as string) || ""}
          onChangeText={(text) => handleChange(question.id, text)}
        />
      )}

      {(question.type === "single_choice" ||
        question.type === "multi_choice") && (
        <FlatList
          data={question.questionOptions || []}
          keyExtractor={(opt) => opt.id.toString()}
          renderItem={renderOption(question)}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ marginVertical: 8 }}
        />
      )}
    </View>
  );

  const renderSection = ({ item: section }: { item: Section }) => (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: darkColors.text }]}>
        {section.title}
      </Text>
      <FlatList
        data={section.questions}
        keyExtractor={(q) => q.id.toString()}
        renderItem={renderQuestion}
        scrollEnabled={false}
      />
    </View>
  );

  const handleSaveAnswers = async () => {
    const uid = user.uid;
    const today = new Date().toISOString().split("T")[0];
    console.log("answers", answers);

    try {
      setLoading(true);
      await setDoc(
        doc(db, "users", uid, "answers", today),
        {
          answers,
          timestamp: new Date(),
        },
        { merge: true }
      );
      setLoading(false);
      Alert.alert("Success", "Answers saved successfully!");
    } catch (err: any) {
      setLoading(false);
      console.error('Failed to save answers."', err);
      Alert.alert("Error", "Failed to save answers.");
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#000" }}>
      <FlatList
        data={sections}
        keyExtractor={(section) => section.id.toString()}
        renderItem={renderSection}
        ListFooterComponent={
          sections.length > 0 ?
          <TouchableOpacity
            style={{
              backgroundColor: "limegreen",
              paddingVertical: 14,
              borderRadius: 8,
              alignItems: "center",
              opacity: isOnline ? 1 : 0.5,
              marginVertical: 16,
            }}
            onPress={handleSaveAnswers}
            disabled={!isOnline}
          >
            <Text style={{ color: "#fff", fontSize: 16, fontWeight: "bold" }}>
              Save Answers
            </Text>
          </TouchableOpacity>
          :null
        }
        style={{ paddingTop: 20 }}
        contentContainerStyle={{
          padding: 16,
          backgroundColor: darkColors.background,
        }}
      />
      {loading && (
        <View
          style={{
            ...StyleSheet.absoluteFillObject,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "rgba(0,0,0,0.2)",
          }}
          pointerEvents="none"
        >
          <ActivityIndicator size="large" color="limegreen" />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: "600", marginBottom: 12 },
  questionContainer: { marginBottom: 16 },
  questionText: { fontSize: 16, marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 8,
  },
  optionText: { fontSize: 14, marginStart: 5 },
  optionContainer: {
    padding: 8,
    borderRadius: 6,
    borderWidth: 1,
  },
});

export default QuestionnaireScreen;
