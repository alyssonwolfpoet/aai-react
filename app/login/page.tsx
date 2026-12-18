"use client";

import { useState } from "react";
import { Box, Button, TextField, Link, Typography, Alert } from "@mui/material";
import LinkNext from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // OAuth2 form data format
      const formData = new URLSearchParams();
      formData.append("grant_type", "password");
      formData.append("username", form.username);
      formData.append("password", form.password);

      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData.toString(),
        credentials: "include",
      });

      const data = await res.json();

      if (!res.ok) {
        const errorMsg = data.detail?.[0]?.msg || data.error || "Erro ao fazer login";
        setError(errorMsg);
      } else {
        // Redireciona para dashboard após login bem-sucedido
        router.push("/dashboard");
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
        Auxiliador IA
      </Typography>
      <Typography variant="body2" mb={1}>
        Seu assistente de estudos
      </Typography>
      <Box sx={{ width: 350, mx: "auto", mt: 4 }}>
        <form onSubmit={handleSubmit}>
          <TextField
            label="E-mail"
            name="username"
            type="email"
            value={form.username}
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
            {loading ? "Entrando..." : "Entrar"}
          </Button>
        </form>
      </Box>
      <Box sx={{ mt: 2, display: "block" }}>
        <LinkNext href="/register" style={{ textDecoration: "underline", color: "var(--mui-palette-primary-main)" }}>
          Ainda não tem conta? Cadastre-se
        </LinkNext>
      </Box>
    </Box>
  );
}