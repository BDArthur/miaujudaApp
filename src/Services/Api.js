import Constants from "expo-constants";

const { apiUrl } = Constants.expoConfig?.extra || {};
export const API_URL = apiUrl;

export async function get(endpoint) {
  try {
    const response = await fetch(`${API_URL}${endpoint}`);
    if (!response.ok) throw new Error("Erro na requisição");
    return response.json();
  } catch (error) {
    console.error("Erro ao buscar dados:", error);
    throw error;
  }
}

export async function fakeLogin(email, password) {
  await new Promise((r) => setTimeout(r, 700));
  if (email === "teste@example.com" && password === "123") {
    return { token: "fake-jwt-token", user: { email } };
  }
  if (email && password) {
    return { token: "demo-token", user: { email } };
  }
  throw new Error("Credenciais inválidas");
}
