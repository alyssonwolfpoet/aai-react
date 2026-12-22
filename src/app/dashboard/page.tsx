"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";

export default function DashboardPage() {
  const [username, setUsername] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Check auth on component mount
  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (token) {
      // Token exists - user is authenticated
      setUsername("Usuário Autenticado");
    } else {
      // No token - redirect to login
      const href = window.location as WindowLocation;
      href.assign("/login");
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Carregando...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-zinc-50 to-gray-100">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl max-w-md w-full border border-zinc-200 dark:border-zinc-700">
        <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-zinc-100 mb-6">
          Olá, {username}!
        </h2>

        <div className="space-y-4">
          <div className="p-4 rounded-md bg-zinc-100 dark:bg-zinc-800">
            <h3 className="font-medium text-zinc-700 dark:text-zinc-300">Bem-vindo de volta!</h3>
            <p className="text-zinc-500 dark:text-zinc-400">
              Você está logado no Auxiliador de Alunos com IA. Use o botão abaixo para
              fazer logout.
            </p>
          </div>

          <div>
            <button
              onClick={() => {
                // Clear the auth token
                localStorage.removeItem("access_token");
                // Redirect to login
                const href = window.location as WindowLocation;
                href.assign("/login");
              }}
              className="w-full py-3 px-4 rounded-md font-medium transition-colors bg-red-600 text-white hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Type for window.location to avoid TypeScript errors
type WindowLocation = {
  assign: (href: string) => void;
};