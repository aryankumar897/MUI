"use client";

import { Typography } from "@mui/material";

export default function AppText({ children, variant = "body1", ...props }) {
  return (
    <Typography variant={variant} {...props}>
      {children}
    </Typography>
  );
}
