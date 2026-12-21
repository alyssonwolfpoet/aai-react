import Image from "next/image";
import Link from "next/link";
import { Box } from "@mui/material";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 via-white to-zinc-100">
      <Box maxWidth="lg" sx={{ py: 16, textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <CssBaseline />

        <Box sx={{ mb: 8 }}>
          <Image
            src="/next.svg"
            alt="Next.js logo"
            width={120}
            height={32}
            sx={{ mb: 4 }}
          />
        </Box>

        <Typography variant="h2" sx={{ mb: 4, fontWeight: 600, color: "zinc.900" }}>
          Auxiliador de Alunos com IA
        </Typography>

        <Typography variant="h6" sx={{ mb: 6, color: "zinc.600" }}>
          Sua assistente pessoal de estudos impulsionada por IA
        </Typography>

        <Box sx={{ maxWidth: 480, mb: 6 }}>
          <Typography variant="body1" sx={{ mb: 2, color: "zinc.600" }}>
            Organize seus estudos, faça perguntas sobre documentos,
            e tenha acesso a resumos e explicações personalizadas.
          </Typography>
        </Box>

        <Grid container direction="column" justify="center" alignItems="center" sx={{ mb: 8 }}>
          <Grid item xs={12} sm={6} md={4}>
            <Link
              href="/login"
              sx={{
                sx: {
                  width: "100%",
                  bgcolor: "primary.main",
                  color: "white",
                  px: 4,
                  py: 3,
                  borderRadius: 2,
                  fontWeight: 500,
                  textTransform: "none",
                  _hover: { bgcolor: "primary.dark" },
                },
              }}
            >
              Entrar / Cadastro
            </Link>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Link
              href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                sx: {
                  width: "100%",
                  bgcolor: "background",
                  color: "text.primary",
                  px: 4,
                  py: 3,
                  borderRadius: 2,
                  fontWeight: 500,
                  border: "1px solid border.main",
                  _hover: { bgcolor: "background" },
                },
              }}
            >
              Deploy no Vercel
            </Link>
          </Grid>
        </Grid>

        <Box sx={{ mt: 8, fontSize: "0.875rem", color: "zinc.500" }}>
          Feito com ❤️ usando Next.js 16 e Material UI
        </Box>
      </Container>
    </div>
  );
}
