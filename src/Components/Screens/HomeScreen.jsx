import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, ScrollView, Dimensions, Alert } from "react-native";
import FormModal from "../FormModal";
import { useAuth } from "../../Context/AuthContext";

const screenWidth = Dimensions.get("window").width;

export default function HomeScreen() {
  const { user } = useAuth();
  const [modalVisible, setModalVisible] = useState(false);
  const [formType, setFormType] = useState(null);

  const openForm = (type) => {
    setFormType(type);
    setModalVisible(true);
  };

  const buttons = [
    { title: "🐾 Anunciar Adoção", color: "#ff47bb", type: "adoption" },
    { title: "🔍 Achei um pet", color: "#ff47bb", type: "found" },
    { title: "😿 Perdi um pet", color: "#ff47bb", type: "lost" },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: "#ffe1f3" }}>
      
      {/* Header */}
      <View style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 14,
        backgroundColor: "#ff47bb",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 6,
      }}>
        <Text style={{ color: "white", fontSize: 22, fontWeight: "bold" }}>Miaujuda</Text>
        {user ? (
          <TouchableOpacity onPress={() => openForm("account")} style={{ padding: 6 }}>
            <Text style={{ color: "white", fontSize: 16, fontWeight: "600" }}>Minha Conta</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={() => openForm("login")} style={{ padding: 6 }}>
            <Text style={{ color: "white", fontSize: 16, fontWeight: "600" }}>Entrar</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Conteúdo principal */}
      <ScrollView contentContainerStyle={{ alignItems: "center", paddingVertical: 30 }}>
        <Image
          source={require("../../../assets/img/dog.png")}
          style={{ width: 400, height: 380, borderRadius: 20, marginBottom: 40, marginTop: -70 }}
          resizeMode="contain"
        />

        {buttons.map((btn, idx) => (
          <TouchableOpacity
            key={idx}
            style={{
              backgroundColor: btn.color,
              width: screenWidth * 0.8,
              paddingVertical: 16,
              borderRadius: 12,
              marginBottom: 20,
              alignItems: "center",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.25,
              shadowRadius: 4,
              elevation: 5,
            }}
            onPress={() => openForm(btn.type)}
          >
            <Text style={{ color: "white", fontSize: 18, fontWeight: "bold" }}>{btn.title}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={{
            backgroundColor: "#fc69c6ff",
            width: screenWidth * 0.6,
            paddingVertical: 14,
            borderRadius: 12,
            marginTop: 20,
            alignItems: "center",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: 4,
            elevation: 5,
          }}
          onPress={() => Alert.alert("Sobre Miaujuda", "Tela futura About")}
        >
          <Text style={{ color: "white", fontSize: 16, fontWeight: "bold" }}>Conheça o Miaujuda</Text>
        </TouchableOpacity>

        <Image
          source={require("../../../assets/img/dog1.png")}
          style={{ width: 400, height: 300, borderRadius: 20, marginBottom: -135, marginTop: 0 }}
          resizeMode="contain"
        />

          <Image
          source={require("../../../assets/img/dados.png")}
          style={{ width: 400, height: 300, borderRadius: 20, marginBottom: 40, marginTop: 0 }}
          resizeMode="contain"
        />

        {/* Seção Nossa equipe */}
<View style={{ width: "90%", marginTop: -10 }}>
  <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 20, color: "#111827" }}>
    Nossa equipe
  </Text>

  <View style={{
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between"
  }}>
    {[
      { name: "Arthur", photo: null },
      { name: "Caio", photo: null },
      { name: "Laiza", photo: null },
      { name: "Livia", photo: null },
    ].map((member, idx) => (
      <View
        key={idx}
        style={{
          width: "48%",
          backgroundColor: "#F9FAFB",
          borderRadius: 12,
          marginBottom: 16,
          alignItems: "center",
          paddingVertical: 16,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
        }}
      >
        <View style={{
          width: 80,
          height: 80,
          borderRadius: 40,
          backgroundColor: "#D1D5DB", // espaço para foto
          marginBottom: 12
        }}>
          {/* Aqui você pode colocar a imagem: <Image source={member.photo} /> */}
        </View>
        <Text style={{ fontWeight: "bold", fontSize: 16, color: "#111827" }}>
          {member.name}
        </Text>
      </View>
    ))}
  </View>
</View>

      {/* Seção Entre em contato conosco */}
<View style={{ width: "95%", marginTop: 40, marginBottom: 40 }}>
  <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 20, color: "#111827" }}>
    Entre em contato conosco
  </Text>

  <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" }}>
    {[
      { title: "Reportar um incidente", phone: "+55 11 91234-5678" },
      { title: "Assuntos de RH", phone: "+55 11 97654-3210" },
      { title: "Suporte Técnico", phone: "+55 11 99876-5432" },
      { title: "Helpdesk da empresa", phone: "+55 11 98765-4321" },
    ].map((contact, idx) => (
      <View
        key={idx}
        style={{
          width: "48%",
          backgroundColor: "#F9FAFB",
          borderRadius: 12,
          marginBottom: 16,
          paddingVertical: 16,
          alignItems: "center",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
        }}
      >
        <Text style={{ fontWeight: "bold", fontSize: 16, color: "#111827", marginBottom: 8 }}>
          {contact.title}
        </Text>
        <Text style={{ fontSize: 14, color: "#6B7280" }}>{contact.phone}</Text>
      </View>
    ))}
  </View>
</View>


      </ScrollView>

      <FormModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        formType={formType}
      />
    </View>
  );
}
