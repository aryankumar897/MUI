import { Box } from "@mui/material";

import Header from "./Header";
import Footer from "./Footer";
import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
      }}
    >
      {/*             
Sidebar on the left */}

      <Sidebar />

      <Box>
        <Header />

        <Box sx={{ p: 2 }}>{children}</Box>
        <Footer />
      </Box>
    </Box>
  );
}
