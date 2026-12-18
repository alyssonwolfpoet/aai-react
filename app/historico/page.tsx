"use client";

import { Box, List, ListItem, ListItemText, Typography } from "@mui/material";

export default function HistoricoPage() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" mb={3}>
        Histórico de Conversas
      </Typography>
      <List>
        <ListItem>
          <ListItemText primary="Cálculo I - Limites" secondary="14:30" />
        </ListItem>
        <ListItem>
          <ListItemText primary="Álgebra Linear - Matrizes" secondary="16/12/2024" />
        </ListItem>
        <ListItem>
          <ListItemText primary="Matemática Discreta" secondary="10/12/2024" />
        </ListItem>
        <ListItem>
          <ListItemText primary="Dividas Gerais" secondary="10/12/2024" />
        </ListItem>
      </List>
    </Box>
  );
}