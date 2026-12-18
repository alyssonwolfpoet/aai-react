"use client";

import { Box, Button, TextField, Select, MenuItem, FormControl, FormLabel, Checkbox, Typography, SelectChangeEvent } from "@mui/material";
import { DashboardLayout } from "@/app/components/DashboardLayout";

export default function PerfilPage() {
  const handleThemeChange = (event: SelectChangeEvent<string>) => {
    console.log("Theme changed to:", event.target.value);
  };

  return (
    <DashboardLayout>
      <Box>
        <Typography variant="h4" mb={3}>
          Meu Perfil
        </Typography>
        
        <Box sx={{ display: "flex", alignItems: "center", mb: 4 }}>
          <Box sx={{ width: 100, height: 100, borderRadius: "50%", border: "1px solid #ccc", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Typography>Profile</Typography>
          </Box>
          <Button variant="outlined" sx={{ ml: 2 }}>Alterar Foto</Button>
        </Box>
        
        <TextField label="Nome" fullWidth margin="normal" disabled />
        <TextField label="E-mail" fullWidth margin="normal" disabled />
        
        <Box sx={{ mb: 4 }}>
          <Typography variant="h6">Preferências</Typography>
          <FormControl fullWidth margin="normal" variant="outlined">
            <FormLabel>Tema</FormLabel>
            <Select value="Claro" onChange={handleThemeChange}>
              <MenuItem value="Claro">Claro</MenuItem>
              <MenuItem value="Escuro">Escuro</MenuItem>
              <MenuItem value="Automático">Automático</MenuItem>
            </Select>
          </FormControl>
          <Box sx={{ display: "flex", alignItems: "center", mt: 2 }}>
            <Checkbox checked sx={{ mr: 1 }} />
            <Typography>Salvar histórico de conversas</Typography>
          </Box>
        </Box>
        
        <Button variant="contained" color="primary" sx={{ mt: 2 }}>
          Salvar Configurações
        </Button>
      </Box>
    </DashboardLayout>
  );
}