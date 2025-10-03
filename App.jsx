import React, { useState } from "react";

function App() {
  const [screen, setScreen] = useState("Home");
  const [user, setUser] = useState(null);

  const handleLogin = () => setUser("user-" + Math.random().toString(36).slice(2, 8));
  const handleLogout = () => setUser(null);

  return (
    <div className="max-w-md mx-auto bg-white shadow-2xl min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50 p-4 border-b border-gray-100">
        <div className="flex justify-between items-center h-12">
          <button onClick={() => setScreen("Home")} className="flex items-center space-x-2 text-pink-600">
            <span className="text-xl font-extrabold tracking-tight">MiaUjuDA</span>
          </button>
          {user ? (
            <button
              onClick={handleLogout}
              className="px-4 py-1 bg-gray-300 text-pink-600 rounded-lg font-semibold hover:bg-gray-400 transition text-sm"
            >
              Sair
            </button>
          ) : (
            <button
              onClick={() => setScreen("Auth")}
              className="px-4 py-1 bg-pink-600 text-white rounded-lg font-semibold hover:bg-pink-700 transition text-sm"
            >
              Login
            </button>
          )}
        </div>
      </header>

      {/* Conteúdo */}
      <main className="flex-grow p-4">
        {screen === "Home" && (
          <div>
            {/* Banner */}
            <section className="text-center py-8 bg-pink-100 rounded-2xl shadow-lg border-b-4 border-pink-600 mb-8">
              <span className="text-5xl block mb-3">❤️</span>
              <h2 className="text-2xl font-extrabold text-gray-800 mb-1">Bem-vindo ao MiaUjuDA</h2>
              <p className="text-sm text-gray-600 max-w-xs mx-auto mb-4">
                Ajudando a encontrar e proteger animais perdidos e em busca de um lar.
              </p>
              <button
                onClick={() => setScreen("Auth")}
                className="mt-2 px-5 py-2 bg-pink-600 text-white rounded-full font-bold shadow-md hover:bg-pink-700 transition text-sm"
              >
                Comece a Ajudar Agora
              </button>
            </section>

            {/* Cards */}
            <section className="text-center pb-4">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Nossas Ações</h3>
              <div className="flex flex-wrap justify-between gap-4">
                <ActionCard icon="🏡" title="Adote um Amigo" desc="Veja pets para adoção." />
                <ActionCard icon="🔍" title="Pet Perdido" desc="Registre um animal perdido/encontrado." />
                <ActionCard icon="🤝" title="Voluntariado" desc="Junte-se à nossa rede de apoio." />
              </div>
            </section>
          </div>
        )}

        {screen === "Auth" && (
          <Auth
            onLogin={() => {
              handleLogin();
              setScreen("Home");
            }}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="text-center py-3 border-t text-gray-500 text-xs bg-white mt-auto">
        <p>&copy; 2025 MiaUjuDA. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

function ActionCard({ icon, title, desc }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-lg border-t-4 border-pink-600 hover:shadow-xl transition flex-1 min-w-[45%]">
      <div className="text-pink-600 mb-3 text-3xl">{icon}</div>
      <h3 className="text-base font-bold text-gray-800 mb-1">{title}</h3>
      <p className="text-gray-600 text-xs">{desc}</p>
    </div>
  );
}

function Auth({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="bg-white p-6 rounded-xl shadow-2xl w-full border-t-8 border-pink-600 max-w-sm">
        <h2 className="text-2xl font-bold text-pink-600 mb-5 text-center">
          {isRegister ? "Cadastre-se" : "Fazer Login"}
        </h2>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onLogin();
          }}
          className="space-y-4"
        >
          <input
            type="email"
            placeholder="E-mail"
            required
            className="w-full p-3 border border-gray-300 rounded-lg"
          />
          <input
            type="password"
            placeholder="Senha"
            required
            className="w-full p-3 border border-gray-300 rounded-lg"
          />
          <button className="w-full mt-4 bg-pink-600 text-white rounded-lg font-bold py-2 hover:bg-pink-700 transition shadow-md">
            {isRegister ? "Criar Conta" : "Entrar"}
          </button>
        </form>

        <div className="mt-4 text-center text-sm text-gray-500">
          {isRegister ? (
            <>
              Já tem conta?{" "}
              <button
                onClick={() => setIsRegister(false)}
                className="text-pink-600 font-semibold hover:underline"
              >
                Faça Login
              </button>
            </>
          ) : (
            <>
              Não tem conta?{" "}
              <button
                onClick={() => setIsRegister(true)}
                className="text-pink-600 font-semibold hover:underline"
              >
                Cadastre-se
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
