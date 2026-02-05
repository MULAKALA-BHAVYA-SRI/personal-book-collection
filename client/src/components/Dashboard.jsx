import { Container, Typography, Box } from "@mui/material";
import Categories from "./Categories";
import Books from "./Books";

const Dashboard = () => {
  return (
    <Container sx={{ mt: 4 }}>
      <Typography
        variant="h4"
        gutterBottom
        sx={{ fontWeight: 600, color: "#5c5470" }}
      >
        📚 My Book Collection
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: 3,
        }}
      >
        <Categories />
        <Books />
      </Box>
    </Container>
  );
};

export default Dashboard;
