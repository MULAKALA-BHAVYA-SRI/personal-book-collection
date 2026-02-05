import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { Dashboard, MenuBook, Logout } from "@mui/icons-material";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const navItems = [
    { text: "Dashboard", icon: <Dashboard />, path: "/" },
    { text: "View Library", icon: <MenuBook />, path: "/view-library" },
    { text: "Logout", icon: <Logout />, path: "/logout" },
  ];

  return (
    <Drawer
      variant="permanent"
      anchor="left"
      sx={{
        width: 200,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: 200,
          boxSizing: "border-box",
          backgroundColor: "#eef2ff",
        },
      }}
    >
      <List>
        {navItems.map(({ text, icon, path }) => (
          <ListItem button key={text} component={Link} to={path}>
            <ListItemIcon>{icon}</ListItemIcon>
            <ListItemText primary={text} />
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};

export default Sidebar;
