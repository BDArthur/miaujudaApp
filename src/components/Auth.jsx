import React, { useState } from "react";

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
            <>Já tem conta?{" "}
              <button onClick={() => setIsRegister(false)} className="text-pink-600 font-semibold hover:underline">Faça Login</button>
            </>
          ) : (
            <>Não tem conta?{" "}
              <button onClick={() => setIsRegister(true)} className="text-pink-600 font-semibold hover:underline">Cadastre-se</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Auth;
