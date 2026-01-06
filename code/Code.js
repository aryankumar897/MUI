"use client";








//layout  and naviagtion

// import LayOut from "@/components/layout/Layout";
// export default function SimpleBadge() {
//   return (
//     <LayOut>
//       <h2>welcome to dashboard</h2>
//       <p>this is main content area</p>
//     </LayOut>
//   );
// }













// start    tooltips badges







// import Badge from '@mui/material/Badge';
// import MailIcon from '@mui/icons-material/Mail';
//  import  { Box}  from "@mui/material"
// export default function SimpleBadge() {
//   return (
//    <Box   sx={{
//  mt:4

//    }}>

//        <Badge color="secondary" variant="dot">
//       <MailIcon color="action" />
//     </Badge>
//    </Box>
//   );
// }







// import Box from '@mui/material/Box';
// import Grid from '@mui/material/Grid';
// import Button from '@mui/material/Button';
// import Tooltip from '@mui/material/Tooltip';

// export default function PositionedTooltips() {
//   return (
//     <Box sx={{ width: 500 }}>



//       <Grid container sx={{ justifyContent: 'center' }}>
//         <Grid>
//           <Tooltip title="Add" placement="top-start">
//             <Button>top-start</Button>
//           </Tooltip>
//           <Tooltip title="Add" placement="top">
//             <Button>top</Button>
//           </Tooltip>
//           <Tooltip title="Add" placement="top-end">
//             <Button>top-end</Button>
//           </Tooltip>
//         </Grid>
//       </Grid>

//       <Grid container sx={{ justifyContent: 'center' }}>
//         <Grid size={6}>
//           <Tooltip title="Add" placement="left-start">
//             <Button>left-start</Button>
//           </Tooltip>
//           <br />
//           <Tooltip title="Add" placement="left">
//             <Button>left</Button>
//           </Tooltip>
//           <br />
//           <Tooltip title="Add" placement="left-end">
//             <Button>left-end</Button>
//           </Tooltip>
//         </Grid>
//         <Grid container direction="column" sx={{ alignItems: 'flex-end' }} size={6}>
//           <Grid>
//             <Tooltip title="Add" placement="right-start">
//               <Button>right-start</Button>
//             </Tooltip>
//           </Grid>
//           <Grid>
//             <Tooltip title="Add" placement="right">
//               <Button>right</Button>
//             </Tooltip>
//           </Grid>
//           <Grid>
//             <Tooltip title="Add" placement="right-end">
//               <Button>right-end</Button>
//             </Tooltip>
//           </Grid>
//         </Grid>
//       </Grid>



//       <Grid container sx={{ justifyContent: 'center' }}>
//         <Grid>
//           <Tooltip title="Add" placement="bottom-start">
//             <Button>bottom-start</Button>
//           </Tooltip>
//           <Tooltip title="Add" placement="bottom">
//             <Button>bottom</Button>
//           </Tooltip>
//           <Tooltip title="Add" placement="bottom-end"  arrow>
//             <Button>bottom-end</Button>
//           </Tooltip>
//         </Grid>
//       </Grid>
//     </Box>
//   );
// }




//  end   tooltips badges










// avatar divider 

// import { Avatar, Divider, Stack, Typography } from "@mui/material";

// export default function AvatarDemo() {
//   return (
//     <Stack   spacing={2}>
//       <Stack    
      
//         direction="row"
//         spacing={2}
//         alignItems="center"
      
//       > <Avatar
//        sx={{ bgcolor: "red" }}
//         >A</Avatar>
//       <Typography>Alice</Typography>
       
//       </Stack>

//        <Divider
        
        
//         />
//         <Typography    variant="body2">
//           User details  below the  divider
//         </Typography>
//     </Stack>
//   );
// }

// paaper  card  components

// import {
//   Card,
//   CardContent,
//   CardActions,
//   Typography,
//   Button,
// } from "@mui/material";

// export default function CardDemo() {
//   return (
//     <Card sx={{ maxWidth: 300   ,  backgroundColor:"black",  color:"white"   }}>
//       <CardContent>
//         <Typography variant="h6">Course title</Typography>

//         <Typography     variant="body2"  color="white">
//           Learn Material UI step by step with real projects
//         </Typography>
//       </CardContent>

//       <CardActions>
//         <Button  size="small" >
//           Enroll Now
//         </Button>
//       </CardActions>
//     </Card>
//   );
// }

// conatiner grid stack

// import { Container, Grid, Paper } from "@mui/material";

// export default function GridDemo() {
//   return (
//     <Container maxWidth="md">
//       <Grid container spacing={2}>
//         {/* left  column */}
//         <Grid item sx={12} md={6}>
//           <Paper>Left Contaent</Paper>
//         </Grid>

//         {/* right  column */}

//         <Grid item sx={12} md={6}>
//           <Paper>right Contaent</Paper>
//         </Grid>
//       </Grid>
//     </Container>
//   );
// }

//  typography ,  box

// import { Typography, Box } from "@mui/material";

// export default function TypographyDemo() {
//   return (
//     <Box sx={{ p: 2 }}>
//       {/* heading */}
//       <Typography variant="h4"> welcome to mui</Typography>

//       {/* paragaph */}
//       <Typography   variant="body1"  color="text.secondary"  >
//         material ui helps you build beautiful reat apps faster
//       </Typography>
//     </Box>
//   );
// }

//buttons, icons & iconButton

// import Stack from "@mui/material/Stack";
// import Button from "@mui/material/Button";
// import DeleteIcon from "@mui/icons-material/Delete";
// import SendIcon from "@mui/icons-material/Send";
// import IconButton from "@mui/material/IconButton";

// export default function ButtonDemo() {
//   return (
//     <>
//     <Stack spacing={2} direction="row">
//         <Button variant="contained" color="primary">
//           Submit
//         </Button>

//         <Button variant="outlined" startIcon={<SendIcon />}>
//           send
//         </Button>

//         <IconButton color="error">
//           <DeleteIcon />
//         </IconButton>
//       </Stack>

//     </>
//   );
// }

// "use client";

// import { styled } from "@mui/material/styles";

// const CustomBox = styled("div")(({ theme }) => ({
//   padding: theme.spacing(2),
//   backgroundColor: theme.palette.primary.main,
//   color: "#fff",
// }));

// export default function StyledDemo() {
//   return (
//     <>
//       <CustomBox>Styled Component</CustomBox>
//       <CustomBox>using mui styled component</CustomBox>
//     </>
//   );
// }

// import { Box,  Typography , Paper,Grid } from "@mui/material";

// export default function Home() {
//   const features = [
//     {
//       id: 1,
//       title: "fast development",
//       desc: "build ui  quikly wihth mui",
//     },
//     {
//       id: 2,
//       title: "responsive degine",
//       desc: "build ui  quikly wihth mui",
//     },
//     {
//       id: 3,
//       title: "reusable components",
//       desc: "build ui  quikly wihth mui",
//     },
//   ];

//   return (
//     <Box
//       sx={{
//         width: "100%",
//         minHeight: "100hv",
//         p: { xs: 2, sm: 4, md: 6 },
//       }}
//     >
//       <Typography
//         variant="h1"
//         sx={{
//           textAlign: "center",
//           mb: 4,
//           fontSize: {
//             xs: "1.8rem",
//             sm: "2.2rem",
//             md: "2.8rem",
//           },
//         }}
//       >
//         welcome to MUI
//       </Typography>

//       <Grid container spacing={3}>
//         {features.map((item) => (
//           <Grid key={item.id} item xs={12} sm={6} md={3}>
//             <Paper
//               elvetion={3}
//               sx={{
//                 p: 3,
//                 height: "100%",
//                 textAlign: "center",
//                 borderRadius: 2,
//               }}
//             >

//               <Typography

//                 variant="h6"

//                  gutterBottom
//               >
//                 {item.title}
//               </Typography>

//               <Typography

//                 variant="body2"
//                 color="text.secondary"
//               >
//                 {item.desc}
//               </Typography>

//             </Paper>
//           </Grid>
//         ))}
//       </Grid>
//     </Box>
//   );
// }
