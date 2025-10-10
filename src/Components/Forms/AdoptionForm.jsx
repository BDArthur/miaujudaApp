import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet, Text } from "react-native";

export default function AdoptionForm({ onSubmit }) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [desc, setDesc] = useState("");

  function handle() {
    const payload = { name, contact, desc };
    // aqui você mandaria para o backend
    if (onSubmit) onSubmit(payload);
    setName(""); setContact(""); setDesc("");
  }

  return (
    <View>
      <TextInput placeholder="Nome do pet" value={name} onChangeText={setName} style={styles.input} />
      <TextInput placeholder="Contato" value={contact} onChangeText={setContact} style={styles.input} />
      <TextInput placeholder="Descrição" value={desc} onChangeText={setDesc} style={[styles.input, { height: 80 }]} multiline />
      <Button title="Anunciar para Adoção" onPress={handle} />
    </View>
  );
}

const styles = StyleSheet.create({
  input: { borderWidth: 1, borderColor: "#ddd", padding: 10, borderRadius: 6, marginBottom: 8 }
});
