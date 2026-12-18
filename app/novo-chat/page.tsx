"use client";

import { Box, Button, TextField, IconButton, Icon, Typography } from "@mui/material";
import { DashboardLayout } from "@/app/components/DashboardLayout";
import Link from "next/link";

export default function NovoChatPage() {
  return (
    <DashboardLayout>
      <Box sx={{ maxWidth: 800, mx: "auto", p: 3 }}>
        <Typography variant="h4" mb={3}>
          Novo Chat
        </Typography>
        <Typography variant="body1" color="text.secondary" mb={4}>
          Inicie uma nova conversa com o Auxiliador IA
        </Typography>
        <Box sx={{ width: "100%", mb: 4 }}>
          <TextField label="Digite sua mensagem..." fullWidth margin="normal" />
          <IconButton>
            <Icon>send</Icon>
          </IconButton>
        </Box>
        <Box sx={{ display: "flex", gap: 2, mt: 2, flexWrap: "wrap" }}>
          <Button variant="outlined" color="secondary" component={Link} href="/conversa">
            Explicar Cálculo I
          </Button>
          <Button variant="outlined" color="secondary" component={Link} href="/conversa">
            Resumir um PDF
          </Button>
          <Button variant="outlined" color="secondary" component={Link} href="/conversa">
            Pesquisar na web
          </Button>
        </Box>
      </Box>
    </DashboardLayout>
  );
}