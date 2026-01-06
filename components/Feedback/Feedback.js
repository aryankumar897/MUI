"use client";

//delete   confirmation   dialog

import { useState } from "react";

import { Dialog, DialogTitle, DialogActions, Button } from "@mui/material";

export default function ConfirmationDialog() {
  const [open, setOpen] = useState(false);

  const handleDelete = () => {
    setOpen(false);
      alert("item  deleted");
      
  };

  return (
    <>
      <Button color="error" onClick={() => setOpen(true)}>
        Delete Item
      </Button>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>ARE you sure you wan t to delete ?</DialogTitle>

        <DialogActions>
          <Button onClick={() => setOpen(false)}>No</Button>

          <Button color="error" onClick={handleDelete}>
            Yes Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

// import { useState } from "react";

// import { Backdrop, CircularProgress, Button, Box } from "@mui/material";
// import LinearProgress from "@mui/material/LinearProgress";

// export default function BackdropEcample() {
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = () => {
//     setLoading(true);
//     setTimeout(() => {
//       setLoading(false);
//     }, 3000);
//   };

//   return (
//     <>
//       <Button variant="contained" onClick={handleSubmit}>
//         Submit Form
//       </Button>
//       <Box sx={{ width: "100%" }}>
//         <LinearProgress />
//       </Box>
//       <Backdrop open={loading}>
//         <CircularProgress enableTrackSlot size="3rem" />
//       </Backdrop>
//     </>
//   );
// }

// import { useState } from "react";

// import {
//   Button,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Typography,
// } from "@mui/material";

// export default function DialogExample() {
//   const [open, setOpen] = useState(false);

//   return (
//     <>
//       <Button variant="outlined" onClick={() => setOpen(true)}>
//         Open Dialog
//       </Button>

//       <Dialog open={open} onClose={() => setOpen(false)}>
//         <DialogTitle>Delete Item</DialogTitle>

//         <DialogContent>
//           <Typography>Are you sure you want to delete this item</Typography>
//         </DialogContent>

//         <DialogActions>
//           <Button onClick={() => setOpen(false)}>Cancel</Button>

//           <Button color="error" variant="contained">
//             Delete
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </>
//   );
// }

// import { useState } from "react";

// import { Button, Snackbar, Alert } from "@mui/material";

// export default function SnackbarExample() {
//   const [open, setOpen] = useState(false);

//   return (
//     <>
//       <Button variant="contained" onClick={() => setOpen(true)}>
//         save data
//       </Button>

//       <Snackbar
//         open={open}
//         autoHideDuration={3000}
//               onClose={() => setOpen(false)}
//                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
//       >
//         <Alert severity="success" onClose={() => setOpen(false)}>
//           Data saved successfully
//         </Alert>
//       </Snackbar>
//     </>
//   );
// }
