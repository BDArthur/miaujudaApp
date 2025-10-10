import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, Text, Alert } from "react-native";
import { fakeLogin } from "../../Services/Api";
import { useAuth } from "../../Context/AuthContext";

export default function LoginForm({ onClose }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    try {
      const result = await fakeLogin(email, password);
      login(result.user); // atualiza o contexto Auth
      Alert.alert("Sucesso", `Bem-vindo, ${result.user.email}!`);
      onClose(); // fecha modal
    } catch (err) {
      Alert.alert("Erro", err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        style={{ borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 8, marginBottom: 12 }}
      />
      <TextInput
        placeholder="Senha"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 8, marginBottom: 12 }}
      />
      <TouchableOpacity
        onPress={handleLogin}
        style={{ backgroundColor: "#111827", paddingVertical: 12, borderRadius: 8, alignItems: "center" }}
        disabled={loading}
      >
        <Text style={{ color: "white", fontWeight: "bold" }}>{loading ? "Entrando..." : "Entrar"}</Text>
      </TouchableOpacity>
    </View>
  );
}
