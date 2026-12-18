"use client";

import { Box, Grid, Card, CardContent, Typography, Button, CardActionArea } from "@mui/material";
import { DashboardLayout } from "@/app/components/DashboardLayout";
import Link from "next/link";

export default function MeusArquivosPage() {
  return (
    <DashboardLayout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" mb={3}>
          Meus Arquivos
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <Card>
              <CardActionArea component={Link} href="/visualizar-documento">
                <CardContent>
                  <Typography variant="h6">Calculo_Volume_1.pdf</Typography>
                  <Typography variant="body2">12 MB</Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardActionArea component={Link} href="/visualizar-documento">
                <CardContent>
                  <Typography variant="h6">Algebra_Linear.pdf</Typography>
                  <Typography variant="body2">8 MB</Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardActionArea component={Link} href="/visualizar-documento">
                <CardContent>
                  <Typography variant="h6">Mat_Discreta.pdf</Typography>
                  <Typography variant="body2">10 MB</Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardActionArea component={Link} href="/visualizar-documento">
                <CardContent>
                  <Typography variant="h6">Exercicios.pdf</Typography>
                  <Typography variant="body2">5 MB</Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        </Grid>
        <Button variant="contained" color="primary" sx={{ mt: 4 }} component={Link} href="/enviar-arquivos">
          Enviar Arquivo
        </Button>
      </Box>
    </DashboardLayout>
  );
}