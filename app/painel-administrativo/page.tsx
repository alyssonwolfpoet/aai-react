"use client";

import { Box, Grid, Card, CardContent, Typography, List, ListItem, ListItemIcon, ListItemText, Icon } from "@mui/material";

export default function PainelAdministrativoPage() {
  return (
    <Grid container>
      <Grid item xs={12} md={4}>
        <List>
          <ListItem button component="a" href="/novo-chat">
            <ListItemIcon>
              <Icon>Chat</Icon>
            </ListItemIcon>
            <ListItemText>Novo Chat</ListItemText>
          </ListItem>
          <ListItem button component="a" href="/historico">
            <ListItemIcon>
              <Icon>History</Icon>
            </ListItemIcon>
            <ListItemText>Histórico</ListItemText>
          </ListItem>
          <ListItem button component="a" href="/meus-arquivos">
            <ListItemIcon>
              <Icon>Files</Icon>
            </ListItemIcon>
            <ListItemText>Arquivos</ListItemText>
          </ListItem>
          <ListItem button component="a" href="/perfil">
            <ListItemIcon>
              <Icon>Settings</Icon>
            </ListItemIcon>
            <ListItemText>Configurações</ListItemText>
          </ListItem>
        </List>
      </Grid>
      <Grid item xs={12} md={8}>
        <Box sx={{ p: 3 }}>
          <Typography variant="h4" mb={2}>
            Painel Administrativo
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
          
          <Grid container spacing={2}>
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
      </Grid>
    </Grid>
  );
}