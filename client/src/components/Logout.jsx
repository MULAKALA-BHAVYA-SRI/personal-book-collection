import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Typography, Box } from "@mui/material";

const Logout = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    setTimeout(() => navigate("/login"), 1500);
  }, [navigate, setIsLoggedIn]);

  return (
    <Box sx={{ mt: 10, textAlign: "center" }}>
      <Typography variant="h6">You have been logged out.</Typography>
    </Box>
  );
};

export default Logout;
