import React from "react";

function Home({ goToAuth }) {
  return (
    <div>
      {/* Banner */}
      <section className="text-center py-8 bg-pink-100 rounded-2xl shadow-lg border-b-4 border-pink-600 mb-8">
        <span className="text-5xl block mb-3">❤️</span>
        <h2 className="text-2xl font-extrabold text-gray-800 mb-1">
          Bem-vindo ao MiaUjuDA
        </h2>
        <p className="text-sm text-gray-600 max-w-xs mx-auto mb-4">
          Ajudando a encontrar e proteger animais perdidos e em busca de um lar.
        </p>
        <button
          onClick={goToAuth}
          className="mt-2 px-5 py-2 bg-pink-600 text-white rounded-full font-bold shadow-md hover:bg-pink-700 transition text-sm"
        >
          Comece a Ajudar Agora
        </button>
      </section>

      {/* Cards de ação */}
      <section className="text-center pb-4">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Nossas Ações</h3>
        <div className="flex flex-wrap justify-between gap-4">
          <ActionCard icon="🏡" title="Adote um Amigo" desc="Veja pets para adoção." />
          <ActionCard icon="🔍" title="Pet Perdido" desc="Registre um animal perdido/encontrado." />
          <ActionCard icon="🤝" title="Voluntariado" desc="Junte-se à nossa rede de apoio." />
        </div>
      </section>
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

export default Home;
