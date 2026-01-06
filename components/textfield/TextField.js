"use client";

//login  form  with validation

import { Box, TextField, Button } from "@mui/material";

import { useState } from "react";

export default function LoginForm() {
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");

  const [passwordError, setPasswordError] = useState("");

  const validateForm = () => {
    let isValid = true;

    if (!email) {
      setEmailError("email is required");
      isValid = false;
    } else if (!email.includes("@")) {
      setEmailError("enter a valid email");
      isValid = false;
    } else {
      setEmailError("");
    }

    //password validation

    if (!password) {
      setPasswordError("passwrd is required");
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError("password must be at lest 6 character");
      isValid = false;
    } else {
      setPasswordError("");
    }

    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      console.log("login data", { email, password });
      alert("login successfull");
    }
  };

  return (
    <>
      {JSON.stringify({ email, password }, null, 4)}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          maxWidth: 400,
          mx: "auto",
          p: 2,
          boxShadow: 3,
          borderRadius: 2,
        }}
      >
        <TextField
          label="Email"
          fullWidth
          margin="normal"
          onChange={(e) => setEmail(e.target.value)}
          error={!!emailError}
          helperText={emailError}
        />

        <TextField
          label="Password"
          type="password"
          fullWidth
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={!!passwordError}
          helperText={passwordError}
        />

        <Button
          type="submit"
          variant="contained"
          fullWidth
          sx={{
            mt: 2,
          }}
        >
          Login
        </Button>
      </Box>
    </>
  );
}

//basic validation example

//   import {   TextField} from "@mui/material"

//    import { useState } from "react";

// export default function ValidationDemo() {

//   const [email, setEmail] = useState("")

//  const isError=!email.includes("@")

//   return (
//     <TextField

//       label="Email"
//       value={email}

//       onChange={(e)=>setEmail(e.target.value)}
//       error={isError}
//       helperText={isError ?"invalid email" :""}

//     />

//    )

//     }

//slider

// import { Slider, Typography } from "@mui/material";

// import { useState } from "react";

// export default function SliderDemo() {
//   const [value, setValue] = useState(30);

//   return (
//     <>
//       <Typography>Valume :{value}</Typography>

//       <Slider
//         value={value}
//         onChange={(e, newValue) => setValue(newValue)}
//         min={0}
//         max={100}
//         valueLabelDisplay="auto"
//          step={10}
//   marks
//       />
//     </>
//   );
// }

//switch

// import { Switch, FormControlLabel } from "@mui/material";

// import { useState } from "react";

// export default function SwitchDemo() {
//   const [darkMode, setDarkMode] = useState(false);

//   return (
//     <>

//       {JSON.stringify(darkMode)}
//        <FormControlLabel
//       control={
//         <Switch
//           checked={darkMode}
//           onChange={(e) => setDarkMode(e.target.checked)}
//         />
//       }
//       label="Dark Mode"
//     />

//     </>
//   );
// }

//radio  group  example

// import Radio from "@mui/material/Radio";
// import RadioGroup from "@mui/material/RadioGroup";
// import FormControlLabel from "@mui/material/FormControlLabel";

// import { useState } from "react";

// export default function RadioButtonsGroup() {
//   const [gender, setGender] = useState("");

//   return (
//     <>
//     {JSON.stringify({gender} ,null,4)}
//      <RadioGroup value={gender} onChange={(e) => setGender(e.target.value)}>
//       <FormControlLabel value="female" control={<Radio />} label="Female" />
//       <FormControlLabel value="male" control={<Radio />} label="Male" />
//         <FormControlLabel value="other" control={<Radio

//  sx={{
//     color: "red",
//     '&.Mui-checked': {
//       color: "greenyellow",
//     },
//   }}

//         />} label="Other" />
//     </RadioGroup>

//     </>
//   );
// }

//  checkbox

// import { Checkbox, FormControlLabel } from "@mui/material";

// import { useState } from "react";

// export default function CheckboxDemo() {
//   const [agree, setAgree] = useState(false);

//   return (
//     <FormControlLabel
//       control={
//         <Checkbox
//           checked={agree}
//           onChange={(e) => setAgree(e.target.checked)}
//            sx={{ '& .MuiSvgIcon-root': { fontSize: 58 } }}
//         />
//       }
//       label="i  agree to  terms"
//     />
//   );
// }

//select  component
// import { TextField, Box, MenuItem } from "@mui/material";

// import { useState } from "react";

// export default function SelectDemo() {
//   const [role, setRole] = useState("user");

//   return (
//     <TextField
//       select
//       label="Role"
//       value={role}
//       onChange={(e) => setRole(e.target.value)}
//       fullWidth
//     >
//       <MenuItem value="admin">Admin</MenuItem>

//       <MenuItem value="user">user</MenuItem>
//     </TextField>
//   );
// }

//controlled input

// import { TextField, Box } from "@mui/material";

// import { useState } from "react";

// export default function ControlledInput() {
//   const [name, setName] = useState("");

//   //value+onchange   it means it is  controlled  input
//   return (
//     <>
//       <Box sx={{ p: 2 }}>
//         <TextField
//           label="Name"
//           value={name}
//           onChange={(e) => setName(setName(e.target.value))}
//         />

//         <TextField label="City" defaultValue="Delhi" />

//         <TextField
//           error
//           id="outlined-read-only-input"
//           label="Read Only"
//           defaultValue="Hello World"
//           slotProps={{
//             input: {
//               readOnly: true,
//             },
//           }}
//           helperText="Incorrect entry."
//               />

//                 <TextField
//           id="outlined-multiline-flexible"
//           label="Multiline"
//           multiline
//           maxRows={40}
//         />
//       </Box>
//     </>
//   );
// }

// import { TextField, Box } from "@mui/material";

// export default function TextFieldDemo() {
//   return (
//     <Box sx={{ p: 2 }}>
//       {/* <TextField label="Email"

//              // variant="outlined"
//      //  variant="filled"
// variant="standard"

//               fullWidth /> */}

//       {/* <TextField

//               label="Password"
//               required
//              variant="outlined"
//               type="password"
//               //disabled

//               helperText="Min 8  characters"
//           /> */}
//     </Box>
//   );
// }
