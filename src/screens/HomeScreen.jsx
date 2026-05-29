import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import phrases from "../data/phrases.json";

export default function HomeScreen() {
  const [current, setCurrent] = useState(randomPhrase());

  function randomPhrase() {
    return phrases[Math.floor(Math.random() * phrases.length)];
  }

  return (
    <View style={styles.container}>
      <Text style={styles.appName}>synanto</Text>

      <View style={styles.card}>
        <Text style={styles.phrase}>{current.text}</Text>
        <Text style={styles.author}>— {current.author}</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setCurrent(randomPhrase())}
      >
        <Text style={styles.buttonText}>Read something else</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF0F5",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  appName: {
    fontSize: 28,
    fontWeight: "300",
    color: "#E91E8C",
    letterSpacing: 6,
    marginBottom: 48,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 32,
    width: "100%",
    shadowColor: "#E91E8C",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
    marginBottom: 32,
  },
  phrase: {
    fontSize: 20,
    color: "#333",
    lineHeight: 30,
    textAlign: "center",
    fontStyle: "italic",
  },
  author: {
    marginTop: 16,
    textAlign: "right",
    color: "#E91E8C",
    fontSize: 13,
  },
  button: {
    backgroundColor: "#E91E8C",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 30,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    letterSpacing: 2,
  },
});
