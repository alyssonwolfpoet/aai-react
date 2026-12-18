"use client";

import { Box, Button, Icon, Typography } from "@mui/material";

export default function VisualizarDocumentoPage() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" mb={3}>
        Visualizar Documento
      </Typography>
      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
        <Icon name="picture_in_picture" color="primary" />
        <Typography variant="body2" sx={{ ml: 2 }}>
          1 / 200
        </Typography>
      </Box>
      <Button variant="outlined" color="secondary" sx={{ position: "absolute", top: 2, right: 2 }}>
        <Icon>close</Icon>
      </Button>
    </Box>
  );
}