"use client";

import { Box, Button, TextField, IconButton, Icon, Typography } from "@mui/material";
import { DashboardLayout } from "@/app/components/DashboardLayout";

export default function ConversaPage() {
  return (
    <DashboardLayout>
      <Box sx={{ maxWidth: 800, mx: "auto", p: 3 }}>
        <Typography variant="h4" mb={3}>
          Conversação
        </Typography>
        <Box sx={{ width: "100%", mb: 4 }}>
          <TextField label="Digite sua mensagem..." fullWidth margin="normal" />
          <IconButton>
            <Icon>send</Icon>
          </IconButton>
        </Box>
        <Box sx={{ display: "flex", gap: 2, mt: 2, flexWrap: "wrap" }}>
          <Button variant="outlined" color="secondary" sx={{ mt: 2 }}>
            Explicar Cálculo I
          </Button>
          <Button variant="outlined" color="secondary" sx={{ mt: 2 }}>
            Resumir um PDF
          </Button>
          <Button variant="outlined" color="secondary" sx={{ mt: 2 }}>
            Pesquisar na web
          </Button>
        </Box>
      </Box>
    </DashboardLayout>
  );
}