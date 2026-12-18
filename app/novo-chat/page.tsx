"use client";

import { Box, Button, TextField, IconButton, Icon, Typography } from "@mui/material";

export default function NovoChatPage() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" mb={3}>
        Novo Chat
      </Typography>
      <Box sx={{ width: 600, mx: "auto", mb: 4 }}>
        <TextField label="Digite sua mensagem..." fullWidth margin="normal" />
        <IconButton>
          <Icon>send</Icon>
        </IconButton>
      </Box>
      <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
        <Button variant="outlined" color="secondary">
          Explique Cálculo I
        </Button>
        <Button variant="outlined" color="secondary">
          Resuma um PDF
        </Button>
        <Button variant="outlined" color="secondary">
          Pesquisar na web
        </Button>
      </Box>
    </Box>
  );
}