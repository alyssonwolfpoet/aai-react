"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Box, Typography, Button, CircularProgress } from "@mui/material";
import Link from "next/link";

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = React.useState(true);

  useEffect(() => {
    // Check if user is authenticated (in a real app, check token/cookie)
    // For now, redirect to login
    const timer = setTimeout(() => {
      router.push("/login");
      setLoading(false);
    }, 100);
    
    return () => clearTimeout(timer);
  }, [router]);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh" }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", p: 3, textAlign: "center" }}>
      <Box sx={{ maxWidth: 400 }}>
        <Typography variant="h3" gutterBottom>
          Auxiliador IA
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          Seu assistente de estudos inteligente
        </Typography>
        <Box sx={{ mt: 4, display: "flex", flexDirection: "column", gap: 2 }}>
          <Button variant="contained" size="large" component={Link} href="/login">
            Entrar
          </Button>
          <Button variant="outlined" size="large" component={Link} href="/register">
            Criar Conta
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
