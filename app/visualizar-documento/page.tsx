"use client";

import { Box, Button, Typography, IconButton } from "@mui/material";
import { DashboardLayout } from "@/app/components/DashboardLayout";
import { PictureInPicture, ArrowBack, ChevronLeft, ChevronRight, Fullscreen, Download } from "@mui/icons-material";
import Link from "next/link";

export default function VisualizarDocumentoPage() {
  return (
    <DashboardLayout>
      <Box sx={{ p: 3, maxWidth: "100%" }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 3 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Button variant="text" size="small" component={Link} href="/meus-arquivos" startIcon={<ArrowBack />}>
              Voltar aos Arquivos
            </Button>
            <Box>
              <Typography variant="h4" sx={{ mb: 0 }}>
                Visualizar Documento
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Calculo_Volume_1.pdf
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: "flex", gap: 1 }}>
            <IconButton aria-label="Tela cheia"><Fullscreen /></IconButton>
            <Button variant="text" aria-label="Baixar" startIcon={<Download />}>Baixar</Button>
          </Box>
        </Box>
        
        <Box
          sx={{
            border: 1,
            borderColor: "divider",
            borderRadius: 2,
            overflow: "hidden",
            backgroundColor: "background.paper",
            minHeight: 500,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Box sx={{ p: 2, borderBottom: 1, borderColor: "divider", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <PictureInPicture sx={{ fontSize: 32, color: "primary.main" }} />
              <Typography variant="h6">Página 1 de 200</Typography>
            </Box>
            <Box sx={{ display: "flex", gap: 1 }}>
              <IconButton aria-label="Página anterior" disabled><ChevronLeft /></IconButton>
              <IconButton aria-label="Próxima página"><ChevronRight /></IconButton>
            </Box>
          </Box>
          <Box sx={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", p: 4, overflow: "auto" }}>
            <Box sx={{ textAlign: "center", maxWidth: 600 }}>
              <Typography variant="h5" mb={2} color="text.secondary">
                Visualizador de PDF
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph>
                Este é um protótipo do visualizador de documentos. Em uma implementação completa,
                aqui seria renderizado o conteúdo do PDF usando uma biblioteca como react-pdf ou PDF.js.
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph>
                O arquivo "Calculo_Volume_1.pdf" (12 MB) seria exibido aqui com navegação de páginas,
                zoom, busca de texto e opções de download.
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </DashboardLayout>
  );
}