import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function HostScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Host Game Night</Text>
      <Text style={styles.subtitle}>Create your own game night event</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
  },
});

