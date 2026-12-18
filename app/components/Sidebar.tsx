"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
  IconButton,
  Drawer,
  AppBar,
  Toolbar,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import {
  Chat as ChatIcon,
  History as HistoryIcon,
  Folder as FolderIcon,
  Settings as SettingsIcon,
  Description as DescriptionIcon,
  AdminPanelSettings as AdminIcon,
  Menu as MenuIcon,
} from "@mui/icons-material";

const navigationItems = [
  { label: "Novo Chat", href: "/novo-chat", icon: <ChatIcon /> },
  { label: "Conversa", href: "/conversa", icon: <ChatIcon /> },
  { label: "Histórico", href: "/historico", icon: <HistoryIcon /> },
  { label: "Meus Arquivos", href: "/meus-arquivos", icon: <FolderIcon /> },
  { label: "Enviar Arquivos", href: "/enviar-arquivos", icon: <DescriptionIcon /> },
  { label: "Configurações", href: "/perfil", icon: <SettingsIcon /> },
];

const adminNavigationItems = [
  { label: "Dashboard", href: "/dashboard", icon: <AdminIcon /> },
  { label: "Painel Admin", href: "/painel-administrativo", icon: <AdminIcon /> },
];

export function Sidebar({ isAdmin = false }: { isAdmin?: boolean }) {
  const pathname = usePathname();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box
      sx={{
        width: 250,
        flexShrink: 0,
        height: "100vh",
        borderRight: 1,
        borderColor: "divider",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box sx={{ p: 2, borderBottom: 1, borderColor: "divider" }}>
        <Typography variant="h6" sx={{ fontWeight: 700, color: "primary.main" }}>
          Auxiliador IA
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Seu assistente de estudos
        </Typography>
      </Box>
      <Divider />
      <Box sx={{ flex: 1, overflow: "auto", p: 1 }}>
        <Typography variant="caption" sx={{ px: 2, py: 1, color: "text.secondary", textTransform: "uppercase" }}>
          Navegação
        </Typography>
        <List component="nav" aria-label="main navigation">
          {navigationItems.map((item) => (
            <ListItem
              key={item.href}
              sx={{ borderRadius: 2, mx: 1, mb: 0.5 }}
              component="div"
            >
              <Link href={item.href}>
                <ListItemButton
                  selected={pathname === item.href}
                  sx={{
                    borderRadius: 2,
                    "&.Mui-selected": {
                      backgroundColor: "primary.main",
                      color: "white",
                      "&:hover": { backgroundColor: "primary.dark" },
                      "& .MuiListItemIcon-root": { color: "white" },
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </Link>
            </ListItem>
          ))}
        </List>
        {isAdmin && (
          <>
            <Divider sx={{ my: 1 }} />
            <Typography variant="caption" sx={{ px: 2, py: 1, color: "text.secondary", textTransform: "uppercase" }}>
              Administração
            </Typography>
            <List component="nav" aria-label="admin navigation">
              {adminNavigationItems.map((item) => (
                <ListItem
                  key={item.href}
                  sx={{ borderRadius: 2, mx: 1, mb: 0.5 }}
                  component="div"
                >
                  <Link href={item.href}>
                    <ListItemButton
                      selected={pathname === item.href}
                      sx={{
                        borderRadius: 2,
                        "&.Mui-selected": {
                          backgroundColor: "primary.main",
                          color: "white",
                          "&:hover": { backgroundColor: "primary.dark" },
                          "& .MuiListItemIcon-root": { color: "white" },
                        },
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
                      <ListItemText primary={item.label} />
                    </ListItemButton>
                  </Link>
                </ListItem>
              ))}
            </List>
          </>
        )}
      </Box>
      <Divider />
      <Box sx={{ p: 1 }}>
        <Typography variant="caption" color="text.secondary" align="center">
          v1.0.0 - Sprint I
        </Typography>
      </Box>
    </Box>
  );

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          width: { md: `calc(100% - 250px)` },
          ml: { md: "250px" },
          zIndex: 1200,
          backgroundColor: "background.paper",
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        <Toolbar>
          {isMobile && (
            <IconButton
              color="inherit"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2 }}
              aria-label="abrir menu"
            >
              <MenuIcon />
            </IconButton>
          )}
          <Typography variant="h6" sx={{ flexGrow: 1, display: { xs: "none", sm: "block" } }}>
            Auxiliador IA
          </Typography>
        </Toolbar>
      </AppBar>
      <Drawer
        variant={isMobile ? "temporary" : "permanent"}
        open={isMobile ? mobileOpen : true}
        onClose={handleDrawerToggle}
        sx={{
          width: 250,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: 250,
            boxSizing: "border-box",
            borderRight: 1,
            borderColor: "divider",
          },
        }}
        ModalProps={{ keepMounted: true }}
      >
        {drawer}
      </Drawer>
    </>
  );
}