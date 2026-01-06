"use client";

import {
  Drawer,
  List,
  ListItem,
  ListItemText,
  useMediaQuery,
  useTheme
} from "@mui/material";

export default function Sidebar() {
  const theme = useTheme();

 
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

     console.log("isMobile" , isMobile)
  return (
    <Drawer
      variant={isMobile ? "temporary" : "permanent"}
      open={!isMobile}
      sx={{
        width: 240,
        "& .MuiDrawer-paper": {
          width: 240,
        },
      }}
    >
      <List>
        {["Dashboard", "Users", "Settings"].map((text) => (
          <ListItem  key={text}>
            <ListItemText primary={text} />
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
}
