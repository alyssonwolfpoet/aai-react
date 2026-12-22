"use client";

import Image from "next/image";
import React from "react";

export default function LoginPage() {
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        // Send as form data to match OAuth2PasswordRequestForm
        // Backend expects: username (can be email) and password
        body: new URLSearchParams({
          username: username,
          password: password,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        // Store token
        localStorage.setItem("access_token", data.access_token);
        // Redirect to home or dashboard
        window.location.href = "/";
      } else {
        const errorData = await response.json();
        setError(errorData.detail || "Credenciais inválidas");
      }
    } catch (err) {
      setError("Erro de conexão. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-zinc-50 to-gray-100">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl max-w-md w-full border border-zinc-200 dark:border-zinc-700">
        <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-zinc-100 mb-6">Login</h2>

        {error && (
          <div className="bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 rounded px-4 py-3 mb-4 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
                      <label htmlFor="username" className="block text-sm font-medium text-gray-700 dark:text-zinc-300 mb-2">
                        Email ou nome de usuário
            </label>
            <input
                        id="username"
              type="email"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full px-4 py-3 border border-zinc-300 rounded-md dark:bg-zinc-700 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600"
              placeholder="seu@email.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-zinc-300 mb-2">
              Senha
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 border border-zinc-300 rounded-md dark:bg-zinc-700 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600"
              placeholder="Sua senha"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 px-4 rounded-md font-medium transition-colors ${loading ? "opacity-60 cursor-not-allowed" : "bg-primary-600 text-white hover:bg-primary-700"}`}
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <div className="text-center mt-6 text-sm">
          <a href="/register" className="text-primary-600 dark:text-primary-400 hover underline">
            Criar conta
          </a>
        </div>
      </div>
    </div>
  );
}