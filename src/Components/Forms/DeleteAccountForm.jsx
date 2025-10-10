import React from "react";
import { View, Text, Button, Alert, StyleSheet } from "react-native";
import { useAuth } from "../../Context/AuthContext";

export default function DeleteAccountForm({ onDeleted }) {
  const { signOut } = useAuth();

  function handleDelete() {
    Alert.alert("Confirmar", "Deseja realmente deletar sua conta?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Deletar",
        style: "destructive",
        onPress: () => {
          // chamada real ao backend deveria ocorrer aqui
          signOut();
          if (onDeleted) onDeleted();
        }
      }
    ]);
  }

  return (
    <View>
      <Text style={styles.text}>Ao deletar, todos os seus dados serão removidos.</Text>
      <Button title="Deletar conta" color="#cc0000" onPress={handleDelete} />
    </View>
  );
}

const styles = StyleSheet.create({
  text: { marginBottom: 12 }
});
