import React from "react";
import { Modal, View, TouchableOpacity, Text, Alert } from "react-native";
import LoginForm from "./Forms/LoginForm";
import AdoptionForm from "./Forms/AdoptionForm";
import FoundPetForm from "./Forms/FoundPetForm";
import LostPetForm from "./Forms/LostPetForm";
import ForgotPasswordForm from "./Forms/ForgotPasswordForm";
import { useAuth } from "../Context/AuthContext";

export default function FormModal({ visible, onClose, formType }) {
  const { logout } = useAuth();

  const renderForm = () => {
    switch (formType) {
      case "login":
        return <LoginForm onClose={onClose} />;
      case "account":
        return (
          <View style={{ alignItems: "center" }}>
            <Text style={{ fontWeight: "bold", fontSize: 18, marginBottom: 20 }}>Minha Conta</Text>

            <TouchableOpacity
              onPress={() => {
                logout();
                onClose();
              }}
              style={{
                backgroundColor: "#111827",
                paddingVertical: 12,
                paddingHorizontal: 30,
                borderRadius: 10,
                marginBottom: 10,
                alignItems: "center",
                width: "80%",
              }}
            >
              <Text style={{ color: "white", fontWeight: "bold" }}>Sair</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => Alert.alert("Deletar Conta", "Função de deletar conta ainda não implementada")}
              style={{
                backgroundColor: "#B91C1C",
                paddingVertical: 12,
                paddingHorizontal: 30,
                borderRadius: 10,
                marginBottom: 10,
                alignItems: "center",
                width: "80%",
              }}
            >
              <Text style={{ color: "white", fontWeight: "bold" }}>Deletar Conta</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => onClose() || setTimeout(() => onClose(), 0) || console.log("Abrir ForgotPasswordForm")}
              style={{
                backgroundColor: "#1E3A8A",
                paddingVertical: 12,
                paddingHorizontal: 30,
                borderRadius: 10,
                alignItems: "center",
                width: "80%",
              }}
            >
              <Text style={{ color: "white", fontWeight: "bold" }}>Esqueci a senha</Text>
            </TouchableOpacity>
          </View>
        );
      case "forgotPassword":
        return <ForgotPasswordForm />;
      case "adoption":
        return <AdoptionForm />;
      case "found":
        return <FoundPetForm />;
      case "lost":
        return <LostPetForm />;
      default:
        return null;
    }
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "rgba(0,0,0,0.5)",
        }}
      >
        <View style={{ width: "90%", backgroundColor: "white", borderRadius: 16, padding: 20 }}>
          {renderForm()}
          <TouchableOpacity
            style={{
              marginTop: 16,
              backgroundColor: "#E5E7EB",
              paddingVertical: 10,
              borderRadius: 10,
              alignItems: "center",
            }}
            onPress={onClose}
          >
            <Text style={{ fontWeight: "bold", color: "#111827" }}>Fechar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
