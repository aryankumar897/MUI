"use client";

import { Box } from "@mui/material";

export default function AppCard({ children }) {
  return (
    <Box
      sx={{
        p: 2,
        borderRadius: 3,
        bgcolor: "background.paper",
        boxShadow: 1,
      }}
    >
      {children}
    </Box>
  );
}
