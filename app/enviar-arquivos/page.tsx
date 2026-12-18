"use client";

import { Box, Button, Icon, Typography } from "@mui/material";

export default function EnviarArquivosPage() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" mb={3}>
        Enviar Arquivos
      </Typography>
      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
        <Icon name="cloud" color="primary" />
        <Typography variant="body2" sx={{ ml: 2 }}>
          Arraste arquivos aqui ou clique para selecionar
        </Typography>
      </Box>
      <Button variant="contained" color="primary" sx={{ mt: 2 }}>
        Enviar Arquivos
      </Button>
    </Box>
  );
}