import Image from "next/image";
import {
  Box,
  Card,
  Container,
  CssBaseline,
  TextField,
  Button,
  Typography,
  Link,
  Grid,
} from "@mui/material";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // TODO: Replace with actual API call to FastAPI
      // const response = await fetch("/api/auth/login", {
      //   method: "POST",
      //   headers: {
      //     "Content-Type": "application/json",
      //   },
      //   body: JSON.stringify({ email, password }),
      // });
      //
      // if (!response.ok) {
      //   const data = await response.json();
      //   throw new Error(data.detail || "Login failed");
      // }
      //
      // // Store token and redirect
      // localStorage.setItem("token", response.headers.get("authorization") || "");
      // router.push("/");

      // Simulated success for now - redirect to home
      // Uncomment and install next/router if using navigation
      // import router from "next/router";
      // router.push("/");

      setLoading(false);
    } catch (err: any) {
      setLoading(false);
      setError(err.message || "Erro inesperado. Tente novamente.");
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 8, mb: 8 }}>
      <CssBaseline />
      <Box sx={{ pt: 4, pb: 4 }}>
        <Grid container sx={{ height: "100vh" }} direction="column" justify="center" alignItems="center">
          <Grid item xs={12} md={5}>
            <Card
              sx={{
                padding: 2,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                borderRadius: 2,
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
              }}
            >
              <Typography variant="h4" sx={{ mb: 3, textAlign: "center", fontWeight: 600 }}>
                Acesso ao Auxiliador IA
              </Typography>

              <Typography variant="h6" sx={{ mb: 4, textAlign: "center", color: "text.secondary" }}>
                Faça login para continuar
              </Typography>

              <form noValidate onSubmit={handleLogin} sx={{ width: "100%", mt: 4 }}>
                {/* Email Field */}
                <TextField
                  sx={{ mb: 3, width: "100%" }}
                  fullWidth
                  variant="outlined"
                  label="E-mail"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                {/* Password Field */}
                <TextField
                  sx={{ mb: 4, width: "100%" }}
                  fullWidth
                  variant="outlined"
                  label="Senha"
                  type="password"
                  placeholder="Sua senha"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                {/* Error Message */}
                {error && (
                  <Box sx={{ backgroundColor: "error.light", color: "error.main", borderRadius: 1, p: 2, mb: 3 }}>
                    <Typography color="error.main">{error}</Typography>
                  </Box>
                )}

                {/* Submit Button */}
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  sx={{ mb: 3, width: "100%", marginTop: 1, fontWeight: 500 }}
                  disabled={loading}
                >
                  {loading ? "Entrando..." : "Entrar"}
                </Button>

                {/* Register link */}
                <Grid container direction="row" justify="center" alignItems="center" sx={{ pt: 4 }}>
                  <Typography variant="body2" color="text.secondary">
                    Não tem uma conta?
                  </Typography>
                  <Link
                    href="/register"
                    sx={{ ml: 1, fontWeight: 500, color: "primary.main" }}
                  >
                    Cadastre-se
                  </Link>
                </Grid>
              </form>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
}