import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";

export default function LostPetForm({ onSubmit }) {
  const [name, setName] = useState("");
  const [where, setWhere] = useState("");
  const [contact, setContact] = useState("");

  function handle() {
    const payload = { name, where, contact };
    if (onSubmit) onSubmit(payload);
    setName(""); setWhere(""); setContact("");
  }

  return (
    <View>
      <TextInput placeholder="Nome do pet" value={name} onChangeText={setName} style={styles.input} />
      <TextInput placeholder="Onde se perdeu" value={where} onChangeText={setWhere} style={styles.input} />
      <TextInput placeholder="Contato" value={contact} onChangeText={setContact} style={styles.input} />
      <Button title="Anunciar pet perdido" onPress={handle} />
    </View>
  );
}

const styles = StyleSheet.create({
  input: { borderWidth: 1, borderColor: "#ddd", padding: 10, borderRadius: 6, marginBottom: 8 }
});
