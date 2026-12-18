"use client";

import { useState, useEffect } from "react";
import { Box, Button, TextField, Link, Typography, Alert } from "@mui/material";
import LinkNext from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Detecta se o registro foi concluído via query-string (opcional)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("registered") === "true") {
      router.push("/dashboard");
    }
  }, [router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email, password: form.password }),
        credentials: "include",
      });

      const data = await res.json();

      if (!res.ok) {
        const errorMsg = data.detail?.[0]?.msg || data.error || "Erro ao criar conta";
        setError(errorMsg);
      } else {
        // Redireciona para login após registro bem-sucedido
        router.push("/login");
      }
    } catch {
      setError("Erro de conexão com o servidor");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ textAlign: "center", mt: 8 }}>
      <Typography variant="h4" mb={3}>
        Criar Conta
      </Typography>
      <Typography variant="body2" mb={1}>
        Comece a usar o Auxiliador IA
      </Typography>
      <Box sx={{ width: 350, mx: "auto", mt: 4 }}>
        <form onSubmit={handleSubmit}>
          <TextField
            label="E-mail"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Senha"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            fullWidth
            margin="normal"
            required
            inputProps={{ minLength: 6 }}
          />
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            size="large"
            sx={{ mt: 2 }}
            disabled={loading}
          >
            {loading ? "Cadastrando..." : "Cadastre-se"}
          </Button>
        </form>
      </Box>
      <Box sx={{ mt: 2, display: "block" }}>
        <LinkNext href="/login" style={{ textDecoration: "underline", color: "var(--mui-palette-primary-main)" }}>
          Já tem conta? Entre aqui
        </LinkNext>
      </Box>
    </Box>
  );
}