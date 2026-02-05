import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import { useEffect, useState } from "react";
import Box from "@mui/material/Box";

import Dashboard from "./components/Dashboard";
import Books from "./components/Books";
import Categories from "./components/Categories";
import Login from "./components/Login";
import Register from "./components/Register";
import Logout from "./components/Logout";
import Sidebar from "./components/Sidebar";
import ViewLibrary from "./components/ViewLibrary";

const theme = createTheme({
  palette: {
    mode: "light",
    background: {
      default: "#f7f5fb",
      paper: "#ffffff",
    },
    primary: {
      main: "#b39ddb", // lavender
    },
    secondary: {
      main: "#ce93d8", // light purple-pink
    },
  },
  shape: {
    borderRadius: 16,
  },
  typography: {
    fontFamily: '"Poppins", "Segoe UI", sans-serif',
  },
});

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });

  useEffect(() => {
    setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box sx={{ display: "flex" }}>
          {isLoggedIn && <Sidebar />}
          <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
            <Routes>
              <Route
                path="/"
                element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />}
              />
              <Route
                path="/books"
                element={isLoggedIn ? <Books /> : <Navigate to="/login" />}
              />
              <Route
                path="/categories"
                element={isLoggedIn ? <Categories /> : <Navigate to="/login" />}
              />
              <Route
                path="/login"
                element={<Login setIsLoggedIn={setIsLoggedIn} />}
              />
              <Route path="/register" element={<Register />} />
              <Route
                path="/logout"
                element={<Logout setIsLoggedIn={setIsLoggedIn} />}
              />
              <Route
                path="/view-library"
                element={
                  isLoggedIn ? <ViewLibrary /> : <Navigate to="/login" />
                }
              />
            </Routes>
          </Box>
        </Box>
      </Router>
    </ThemeProvider>
  );
};

export default App;
