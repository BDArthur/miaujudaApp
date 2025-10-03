import React from "react";

function Header({ user, onLogin, onLogout, goHome }) {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50 p-4 border-b border-gray-100">
      <div className="flex justify-between items-center h-12">
        <button onClick={goHome} className="flex items-center space-x-2 text-pink-600">
          <span className="text-xl font-extrabold tracking-tight">MiaUjuDA</span>
        </button>
        {user ? (
          <button
            onClick={onLogout}
            className="px-4 py-1 bg-gray-300 text-pink-600 rounded-lg font-semibold hover:bg-gray-400 transition text-sm"
          >
            Sair
          </button>
        ) : (
          <button
            onClick={onLogin}
            className="px-4 py-1 bg-pink-600 text-white rounded-lg font-semibold hover:bg-pink-700 transition text-sm"
          >
            Login
          </button>
        )}
      </div>
    </header>
  );
}

export default Header;
