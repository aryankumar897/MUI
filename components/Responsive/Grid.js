"use client";


import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function NestedGridColumns() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2} columns={24}>
        <Grid size={8}>
          <Item>size=8/24</Item>
        </Grid>
        <Grid container size={16}>
          <Grid size={12}>
            <Item>nested size=12/24</Item>
          </Grid>
          <Grid size={12}>
            <Item>nested size=12/24</Item>
          </Grid>
        </Grid>
        <Grid size={8}>
          <Item>size=8/24</Item>
        </Grid>
        <Grid container columns={12} size={16}>
          <Grid size={6}>
            <Item>nested size=6/12</Item>
          </Grid>
          <Grid size={6}>
            <Item>nested size=6/12</Item>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}














//  method 2  using  useMediaquey

// import { useMediaQuery, useTheme, Button } from "@mui/material";

// export default function ConditionlRender() {
//   const theme = useTheme();

//   const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
//   return isDesktop ? (
//     <Button variant="contained">desktop bUTTON</Button>
//   ) : (
//     <Button variant="outlined">mOBILE bUTTON</Button>
//   );
// }

//  method 1   hiding /showing  components  by  scrren  size

// import { Box } from "@mui/material";

// export default function HideShow() {
//   return (
//     <>
//       <Box
//         sx={{
//           display: {
//             xs: "none",
//             md: "block",
//           },
//         }}
//       >
//         desktop Menu
//       </Box>

//       <Box
//         sx={{
//           display: {
//            xs: "block",
//             md: "none",
//           },
//         }}
//       >
//         Mobile Menu
//       </Box>
//     </>
//   );
// }

// adaptive layouts  column to  row layout

// import { Stack, Box } from "@mui/material";

// export default function AdaptiveLayout() {
//   return (
//     <Stack
//       direction={{
//         sx: "column",
//         md: "row",
//       }}
//       spacing={2}
//     >
//       <Box
//         sx={{
//           bgcolor: "primary.main",
//           p: 2,
//           color: "#fff",
//         }}
//       >
//         Sidebar
//       </Box>

//       <Box
//         sx={{
//           bgcolor: "secondary.main",
//           p: 2,
//           color: "#fff",
//         }}
//       >
//         Main content
//       </Box>
//     </Stack>
//   );
// }

//responsive font sizes

// import { Typography } from "@mui/material";

// export default function ResponsiveText() {
//   return (
//     <Typography
//       sx={{
//         fontSize: {
//           xs: "1.2rem",
//           sm: "1.6rem",
//           md: "2rem",
//         },

//         fontWeight: 600,
//       }}
//     >
//       Responsive Heading
//     </Typography>
//   );
// }

// import { useTheme, useMediaQuery, Typography } from "@mui/material";

// export default function MediaQueryExample() {
//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down("md"));

//   return (
//     <>
//       {JSON.stringify(isMobile)}
//       <Typography variant="h6">
//         {isMobile ? "movile view" : "desktop  view"}
//       </Typography>
//     </>
//   );
// }

// import { Box, Typography } from "@mui/material";
// //import Grid from '@mui/material/GridLegacy';

// import Grid from "@mui/material/Grid";
// export default function GridExample() {
//   return (
//     <Box sx={{ p: 2, width: "100vw" }}>
//       <Grid container spacing={2}>
//         <Grid size={{ sx: 12, sm: 6, md: 4 }}>
//           <Box
//             sx={{
//               bgcolor: "primary.main",
//               color: "#fff",
//               p: 4,

//               width: "100%",
//               textAlign: "center",
//             }}
//           >
//             <Typography>Card 1</Typography>
//           </Box>
//         </Grid>

//         <Grid size={{ sx: 12, sm: 6, md: 4 }}>
//           <Box
//             sx={{
//               bgcolor: "primary.main",
//               color: "#fff",
//               p: 4,

//               width: "100%",
//               textAlign: "center",
//             }}
//           >
//             <Typography>Card 2</Typography>
//           </Box>
//         </Grid>

//         <Grid size={{ sx: 12, sm: 6, md: 4 }}>
//           <Box
//             sx={{
//               bgcolor: "primary.main",
//               color: "#fff",
//               p: 4,

//               width: "100%",
//               textAlign: "center",
//             }}
//           >
//             <Typography>Card 3</Typography>
//           </Box>
//         </Grid>
//       </Grid>
//     </Box>
//   );
// }

//gridlegacy old
//    <Grid container spacing={2}>

//         <Grid item xs={12} sm={6} md={4}>
//           <Box sx={{ bgcolor: "primary.main", color: "#fff", p: 2 }}>
//             <Typography>Card 1</Typography>
//           </Box>
//         </Grid>

//         <Grid item xs={12} sm={6} md={4}>
//           <Box sx={{ bgcolor: "secondary.main", color: "#fff", p: 2 }}>
//             <Typography>Card 2</Typography>
//           </Box>
//         </Grid>

//         <Grid item xs={12} sm={12} md={4}>
//           <Box sx={{ bgcolor: "success.main", color: "#fff", p: 2 }}>
//             <Typography>Card 3</Typography>
//           </Box>
//         </Grid>
//       </Grid>
