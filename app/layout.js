"use client";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import { ThemeProvider } from "@mui/material/styles";

import { CssBaseline } from "@mui/material";
import theme from "@/theme";
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

// "use client";

// import { Geist, Geist_Mono } from "next/font/google";
// import "./globals.css";
// import { ThemeProvider } from "@mui/material/styles";
// import { Button } from "@mui/material";

// //import { getTheme } from "@/theme/theme";
// import theme from "@/theme/theme";

// import { useState } from "react";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// import { CssBaseline } from '@mui/material';

// export default function RootLayout({ children }) {
//   const [mode, setMode] = useState("light");

//   return (
//     <html lang="en">
//       <body className={`${geistSans.variable} ${geistMono.variable}`}>
//         <ThemeProvider theme={theme}>
//           {/* <Button
//             variant="contained"
//             onClick={() =>
//               setMode((prev) => (prev === "light" ? "dark" : "light"))
//             }
//           >
//             Toggle Theme
//           </Button> */}
//      <CssBaseline />
//           {children}
//         </ThemeProvider>
//       </body>
//     </html>
//   );
// }
