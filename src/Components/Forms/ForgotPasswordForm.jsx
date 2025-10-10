import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";

export default function FoundPetForm({ onSubmit }) {
  const [desc, setDesc] = useState("");
  const [where, setWhere] = useState("");
  const [contact, setContact] = useState("");

  function handle() {
    const payload = { desc, where, contact };
    if (onSubmit) onSubmit(payload);
    setDesc(""); setWhere(""); setContact("");
  }

  return (
    <View>
      <TextInput placeholder="Descrição do pet" value={desc} onChangeText={setDesc} style={styles.input} />
      <TextInput placeholder="Onde achou" value={where} onChangeText={setWhere} style={styles.input} />
      <TextInput placeholder="Contato" value={contact} onChangeText={setContact} style={styles.input} />
      <Button title="Anunciar pet encontrado" onPress={handle} />
    </View>
  );
}

const styles = StyleSheet.create({
  input: { borderWidth: 1, borderColor: "#ddd", padding: 10, borderRadius: 6, marginBottom: 8 }
});
