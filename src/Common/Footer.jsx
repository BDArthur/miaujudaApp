import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Footer() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>© Miaujuda</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12, alignItems: "center" },
  text: { fontSize: 12, color: "#666" }
});
