"use client";

import { Box, List, ListItem, ListItemText, Typography, ListItemButton, ListItemIcon } from "@mui/material";
import { DashboardLayout } from "@/app/components/DashboardLayout";
import { Chat as ChatIcon } from "@mui/icons-material";
import Link from "next/link";

export default function HistoricoPage() {
  return (
    <DashboardLayout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" mb={3}>
          Histórico de Conversas
        </Typography>
        <List>
          <ListItemButton component={Link} href="/conversa">
            <ListItemIcon><ChatIcon /></ListItemIcon>
            <ListItemText primary="Cálculo I - Limites" secondary="14:30" />
          </ListItemButton>
          <ListItemButton component={Link} href="/conversa">
            <ListItemIcon><ChatIcon /></ListItemIcon>
            <ListItemText primary="Álgebra Linear - Matrizes" secondary="16/12/2024" />
          </ListItemButton>
          <ListItemButton component={Link} href="/conversa">
            <ListItemIcon><ChatIcon /></ListItemIcon>
            <ListItemText primary="Matemática Discreta" secondary="10/12/2024" />
          </ListItemButton>
          <ListItemButton component={Link} href="/conversa">
            <ListItemIcon><ChatIcon /></ListItemIcon>
            <ListItemText primary="Dívidas Gerais" secondary="10/12/2024" />
          </ListItemButton>
        </List>
      </Box>
    </DashboardLayout>
  );
}