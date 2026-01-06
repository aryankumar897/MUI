"use client";




import Skeleton from '@mui/material/Skeleton';
import Box from '@mui/material/Box';

export default function SkeletonColor() {
  return (
    <Box
      sx={{
        bgcolor: '#121212',
        p: 8,
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <Skeleton
        sx={{ bgcolor: 'red' }}
        variant="rectangular"
        width={210}
        height={118}
      />
    </Box>
  );
}






// import Skeleton from '@mui/material/Skeleton';
// import Stack from '@mui/material/Stack';

// export default function Variants() {
//   return (
//     <Stack spacing={1}>
//       {/* For variant="text", adjust the height via font-size */}
//       <Skeleton variant="text" sx={{ fontSize: '9rem' }} />
//       {/* For other variants, adjust the size with `width` and `height` */}
//       <Skeleton variant="circular" width={50} height={50} />
//       <Skeleton variant="rectangular" width={210} height={60} />
//       <Skeleton variant="rounded" width={210} height={60} />
//     </Stack>
//   );
// }









// import Accordion from '@mui/material/Accordion';
// import AccordionSummary from '@mui/material/AccordionSummary';
// import AccordionDetails from '@mui/material/AccordionDetails';
// import Typography from '@mui/material/Typography';
// import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
// import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

// export default function AccordionExpandIcon() {
//   return (
//     <div>
//       <Accordion>
//         <AccordionSummary
//           expandIcon={<ArrowDownwardIcon />}
//           aria-controls="panel1-content"
//           id="panel1-header"
//         >
//           <Typography component="span">Accordion 1</Typography>
//         </AccordionSummary>
//         <AccordionDetails>
//           <Typography>
//             Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
//             malesuada lacus ex, sit amet blandit leo lobortis eget.
//           </Typography>
//         </AccordionDetails>
//       </Accordion>
//       <Accordion>
//         <AccordionSummary
//           expandIcon={<ArrowDropDownIcon />}
//           aria-controls="panel2-content"
//           id="panel2-header"
//         >
//           <Typography component="span">Accordion 2</Typography>
//         </AccordionSummary>
//         <AccordionDetails>
//           <Typography>
//             Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
//             malesuada lacus ex, sit amet blandit leo lobortis eget.
//           </Typography>
//         </AccordionDetails>
//       </Accordion>
//     </div>
//   );
// }







//chips tags

// import Chip from '@mui/material/Chip';
// import Stack from '@mui/material/Stack';

// export default function DeletableChips() {
//   const handleDelete = () => {
//     alert('You clicked the delete icon.');
//   };

//   return (
//     <Stack direction="row" spacing={1}>
//       <Chip label="Deletable" onDelete={handleDelete} />
//       <Chip label="Deletable" variant="outlined" onDelete={handleDelete} />
//     </Stack>
//   );
// }


// import { List, ListItem, ListItemText, Paper } from "@mui/material";

// const items = ["Dashboard", "PROFILE", "sETTINGS", "lOGoUT"];

// export default function ListExample() {
//   return (
//     <Paper sx={{ maxWidth: 300 }}>
//       <List>
//         {items.map((item, index) => (
//           <ListItem key={index} divider>
//             <ListItemText primary={item} />
//           </ListItem>
//         ))}
//       </List>
//     </Paper>
//   );
// }

// const users = [
//   {
//     id: 1,
//     name: "Amit",
//     email: "amit@gmail.com",
//     role: "Admin",
//   },

//   {
//     id: 2,
//     name: "Rahul",
//     email: "rahul@gmail.com",
//     role: "User",
//   },
//   {
//     id: 3,
//     name: "Alice",
//     email: "alice@gmail.com",
//     role: "Manager",
//   },
//   {
//     id: 1,
//     name: "Amit q",
//     email: "amit@gmail.com",
//     role: "Admin",
//   },

//   {
//     id: 2,
//     name: "Rahul 1",
//     email: "rahul@gmail.com",
//     role: "User",
//   },
//   {
//     id: 3,
//     name: "Alice  2",
//     email: "alice@gmail.com",
//     role: "Manager",
//   },
//   {
//     id: 1,
//     name: "Amit",
//     email: "amit@gmail.com",
//     role: "Admin",
//   },

//   {
//     id: 2,
//     name: "Rahul",
//     email: "rahul@gmail.com",
//     role: "User",
//   },
//   {
//     id: 3,
//     name: "Alice",
//     email: "alice@gmail.com",
//     role: "Manager",
//   },
//   {
//     id: 1,
//     name: "Amit",
//     email: "amit@gmail.com",
//     role: "Admin",
//   },

//   {
//     id: 2,
//     name: "Rahul",
//     email: "rahul@gmail.com",
//     role: "User",
//   },
//   {
//     id: 3,
//     name: "Alice",
//     email: "alice@gmail.com",
//     role: "Manager",
//   },
//   {
//     id: 1,
//     name: "Amit",
//     email: "amit@gmail.com",
//     role: "Admin",
//   },

//   {
//     id: 2,
//     name: "Rahul",
//     email: "rahul@gmail.com",
//     role: "User",
//   },
//   {
//     id: 3,
//     name: "Alice",
//     email: "alice@gmail.com",
//     role: "Manager",
//   },
//   {
//     id: 1,
//     name: "Amit",
//     email: "amit@gmail.com",
//     role: "Admin",
//   },

//   {
//     id: 2,
//     name: "Rahul",
//     email: "rahul@gmail.com",
//     role: "User",
//   },
//   {
//     id: 3,
//     name: "Alice",
//     email: "alice@gmail.com",
//     role: "Manager",
//   },
//   {
//     id: 1,
//     name: "Amit",
//     email: "amit@gmail.com",
//     role: "Admin",
//   },

//   {
//     id: 2,
//     name: "Rahul",
//     email: "rahul@gmail.com",
//     role: "User",
//   },
//   {
//     id: 3,
//     name: "Alice",
//     email: "alice@gmail.com",
//     role: "Manager",
//   },
//   {
//     id: 1,
//     name: "Amit",
//     email: "amit@gmail.com",
//     role: "Admin",
//   },

//   {
//     id: 2,
//     name: "Rahul",
//     email: "rahul@gmail.com",
//     role: "User",
//   },
//   {
//     id: 3,
//     name: "Alice",
//     email: "alice@gmail.com",
//     role: "Manager",
//   },
// ];

// import { Pagination, Stack, Typography, Box } from "@mui/material";

// import { useState } from "react";

// export default function PaginationDemo() {
//   const [page, setPage] = useState(1);

//   const userPerPage = 3;

//   const totalPages = Math.ceil(users.length / userPerPage);

//   const startIndex = (page - 1) * userPerPage;
//   const endIndex = startIndex + userPerPage

//   const currentUsers = users.slice(startIndex, endIndex);

//   return (
//       <Stack spacing={2} alignItems="center">

//       <Typography>Current page :{page}</Typography>

//       <Stack spacing={1} width={400}>
//         {currentUsers.map((user, index) => (
//           <Box
//             key={index}
//             sx={{
//               p: 2,
//               border: "1px solid #ccc",

//               borderRadius: 1,
//             }}
//           >
//             <Typography>
//               <b>Name</b>
//               {user.name}
//             </Typography>
//             <Typography>
//               <b>eamil</b>
//               {user.email}
//             </Typography>
//             <Typography>
//               <b>role</b>
//               {user.role}
//             </Typography>
//           </Box>
//         ))}
//       </Stack>

//       <Pagination
//         count={totalPages}
//         page={page}
//         onChange={(event, value) => {
//           setPage(value);
//         }}
//         color="primary"
//       />
//     </Stack>
//   );
// }

// import Table from "@mui/material/Table";
// import TableBody from "@mui/material/TableBody";
// import TableCell from "@mui/material/TableCell";
// import TableContainer from "@mui/material/TableContainer";
// import TableHead from "@mui/material/TableHead";
// import TableRow from "@mui/material/TableRow";
// import Paper from "@mui/material/Paper";

// const users = [
//   {
//     id: 1,
//     name: "Amit",
//     email: "amit@gmail.com",
//     role: "Admin",
//   },

//   {
//     id: 2,
//     name: "Rahul",
//     email: "rahul@gmail.com",
//     role: "User",
//   },
//   {
//     id: 3,
//     name: "Alice",
//     email: "alice@gmail.com",
//     role: "Manager",
//     },
//    {
//     id: 1,
//     name: "Amit",
//     email: "amit@gmail.com",
//     role: "Admin",
//   },

//   {
//     id: 2,
//     name: "Rahul",
//     email: "rahul@gmail.com",
//     role: "User",
//   },
//   {
//     id: 3,
//     name: "Alice",
//     email: "alice@gmail.com",
//     role: "Manager",
//   },
//    {
//     id: 1,
//     name: "Amit",
//     email: "amit@gmail.com",
//     role: "Admin",
//   },

//   {
//     id: 2,
//     name: "Rahul",
//     email: "rahul@gmail.com",
//     role: "User",
//   },
//   {
//     id: 3,
//     name: "Alice",
//     email: "alice@gmail.com",
//     role: "Manager",
//   },
//    {
//     id: 1,
//     name: "Amit",
//     email: "amit@gmail.com",
//     role: "Admin",
//   },

//   {
//     id: 2,
//     name: "Rahul",
//     email: "rahul@gmail.com",
//     role: "User",
//   },
//   {
//     id: 3,
//     name: "Alice",
//     email: "alice@gmail.com",
//     role: "Manager",
//   },
//    {
//     id: 1,
//     name: "Amit",
//     email: "amit@gmail.com",
//     role: "Admin",
//   },

//   {
//     id: 2,
//     name: "Rahul",
//     email: "rahul@gmail.com",
//     role: "User",
//   },
//   {
//     id: 3,
//     name: "Alice",
//     email: "alice@gmail.com",
//     role: "Manager",
//   },
//    {
//     id: 1,
//     name: "Amit",
//     email: "amit@gmail.com",
//     role: "Admin",
//   },

//   {
//     id: 2,
//     name: "Rahul",
//     email: "rahul@gmail.com",
//     role: "User",
//   },
//   {
//     id: 3,
//     name: "Alice",
//     email: "alice@gmail.com",
//     role: "Manager",
//   },
//    {
//     id: 1,
//     name: "Amit",
//     email: "amit@gmail.com",
//     role: "Admin",
//   },

//   {
//     id: 2,
//     name: "Rahul",
//     email: "rahul@gmail.com",
//     role: "User",
//   },
//   {
//     id: 3,
//     name: "Alice",
//     email: "alice@gmail.com",
//     role: "Manager",
//   },
//    {
//     id: 1,
//     name: "Amit",
//     email: "amit@gmail.com",
//     role: "Admin",
//   },

//   {
//     id: 2,
//     name: "Rahul",
//     email: "rahul@gmail.com",
//     role: "User",
//   },
//   {
//     id: 3,
//     name: "Alice",
//     email: "alice@gmail.com",
//     role: "Manager",
//   },

// ];

// export default function UserTable() {
//   return (
//     <TableContainer component={Paper}>
//       <Table>
//         <TableHead>
//           <TableCell>ID</TableCell>
//           <TableCell>Name</TableCell>

//           <TableCell>Email</TableCell>

//           <TableCell>Role</TableCell>
//         </TableHead>

//         <TableBody>
//           {users.map((user ,index) => (
//             <TableRow key={index}>
//               <TableCell>{user.id}</TableCell>

//               <TableCell>{user.name}</TableCell>

//               <TableCell>{user.email}</TableCell>

//               <TableCell>{user.role}</TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>
//     </TableContainer>
//   );
// }
