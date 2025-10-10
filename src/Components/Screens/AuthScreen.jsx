import React from "react";
import { View } from "react-native";
import Header from "../../Common/Header";
import LoginForm from "../Forms/LoginForm";
import Footer from "../../Common/Footer";

export default function AuthScreen({ navigation }) {
  return (
    <View className="flex-1 bg-yellow-50">
      <Header title="Entrar" />
      <View className="flex-1 justify-center px-6 py-4">
        <View className="bg-white border border-yellow-200 rounded-2xl p-5 shadow-md">
          <LoginForm onSuccess={() => navigation.navigate("Home")} />
        </View>
      </View>
      <Footer />
    </View>
  );
}
