"use client";

import { Box, Grid, Card, CardContent, Typography } from "@mui/material";
import { DashboardLayout } from "@/app/components/DashboardLayout";

export default function PainelAdministrativoPage() {
  return (
    <DashboardLayout isAdmin={true}>
      <Box>
        <Typography variant="h4" mb={2}>
          Painel Administrativo
        </Typography>
        <Typography variant="body1" color="text.secondary" mb={4}>
          Gerenciamento e monitoramento do sistema
        </Typography>
        
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6">1,250</Typography>
                <Typography variant="body2">Usuários</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6">12.5 MB</Typography>
                <Typography variant="body2">Arquivos</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6">99.9%</Typography>
                <Typography variant="body2">Uptime</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
        
        <Grid container spacing={2} mt={2}>
          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">API FastAPI</Typography>
                <Typography variant="body2">Online</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">Ollama</Typography>
                <Typography variant="body2">Online</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">Banco de Dados</Typography>
                <Typography variant="body2">Online</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </DashboardLayout>
  );
}