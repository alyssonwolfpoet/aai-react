"use client";

import { Box, Button, Typography, Input, IconButton, Alert } from "@mui/material";
import { DashboardLayout } from "@/app/components/DashboardLayout";
import { CloudUpload, ArrowBack } from "@mui/icons-material";
import Link from "next/link";
import { useState } from "react";

export default function EnviarArquivosPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setMessage(null);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    
    setUploading(true);
    setMessage(null);
    
    // Simulate upload
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setUploading(false);
    setSelectedFile(null);
    setMessage({ type: "success", text: "Arquivo enviado com sucesso!" });
  };

  return (
    <DashboardLayout>
      <Box sx={{ p: 3, maxWidth: 600, mx: "auto" }}>
        <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
          <Button variant="text" size="small" component={Link} href="/meus-arquivos" startIcon={<ArrowBack />}>
            Voltar
          </Button>
          <Typography variant="h4" sx={{ flexGrow: 1, ml: 2 }}>
            Enviar Arquivos
          </Typography>
        </Box>
        
        {message && (
          <Alert severity={message.type} sx={{ mb: 3 }} onClose={() => setMessage(null)}>
            {message.text}
          </Alert>
        )}
        
        <Box
          sx={{
            border: 2,
            borderColor: selectedFile ? "primary.main" : "divider",
            borderStyle: "dashed",
            borderRadius: 3,
            p: 6,
            textAlign: "center",
            mb: 3,
            backgroundColor: selectedFile ? "action.hover" : "transparent",
            transition: "all 0.2s",
          }}
        >
          <input
            type="file"
            id="file-upload"
            onChange={handleFileChange}
            style={{ display: "none" }}
            accept=".pdf,.doc,.docx,.txt,.md"
          />
          <label htmlFor="file-upload" style={{ cursor: "pointer", display: "block" }}>
            {selectedFile ? (
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 2 }}>
                <CloudUpload sx={{ fontSize: 48, color: "primary.main" }} />
                <Box>
                  <Typography variant="h6">{selectedFile.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </Typography>
                </Box>
              </Box>
            ) : (
              <Box>
                <CloudUpload sx={{ fontSize: 64, color: "action.disabled", mb: 2 }} />
                <Typography variant="h6" gutterBottom>
                  Arraste arquivos aqui ou clique para selecionar
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  PDF, DOC, DOCX, TXT, MD (máx. 50MB)
                </Typography>
              </Box>
            )}
          </label>
        </Box>
        
        <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
          <Button
            variant="outlined"
            component={Link}
            href="/meus-arquivos"
            disabled={uploading}
          >
            Cancelar
          </Button>
          <Button
            variant="contained"
            color="primary"
            size="large"
            onClick={handleUpload}
            disabled={!selectedFile || uploading}
            startIcon={uploading ? <Box sx={{ width: 20, height: 20 }} /> : <CloudUpload />}
          >
            {uploading ? "Enviando..." : "Enviar Arquivo"}
          </Button>
        </Box>
      </Box>
    </DashboardLayout>
  );
}