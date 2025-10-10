import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Header({ title = "Miaujuda" }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingTop: 20, paddingBottom: 12, alignItems: "center", backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "700" }
});
