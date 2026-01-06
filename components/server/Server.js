import { Typography, Box, Container } from "@mui/material";

 
export default function BlogPage() {
  return (
      <Container
          
          
          sx={{
                
              mt: 2,
               bgcolor:"primary.main"
            }}
      
 
      
      >
          <Typography
          
          
              component="h1"
              
               variant="h4"
          >Learn nextjs with mui</Typography>

          <Typography
          
               component="p"
          >
        this is tutorials helps you master mui with nextjs
      </Typography>
    </Container>
  );
}

// export default function HomePage() {
//   return (
//       <Box sx={{
//         p:4
//       }}>

//       <Typography>Welcome to next.js with MUI</Typography>
//     </Box>
//   );
// }
