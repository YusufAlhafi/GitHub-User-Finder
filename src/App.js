import React, { useState } from "react";
import {
  Container,
  Typography,
  Grid,
  Paper,
  Card,
  CardContent,
  Box,
} from "@mui/material";
import UserSearch from "./UserSearch";
import SearchHistory from "./SearchHistory";
import SearchIcon from "@mui/icons-material/Search";
import HistoryIcon from "@mui/icons-material/History";

/*
  App Bileşeni
  - Kullanıcı arama ve arama geçmişi işlemlerini yönetir.
  - State üzerinden arama geçmişini localStorage'dan yükler ve günceller.
 */
function App() {
  // Arama geçmişini state olarak tutuyoruz (localStorage'dan yükleniyor)
  const [history, setHistory] = useState(
    JSON.parse(localStorage.getItem("searchHistory")) || []
  );

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{
          backgroundColor: "#00bfff",
          color: "white",
          py: 2,
          borderRadius: 2,
          mb: 4,
          fontWeight: "bold",
        }}
      >
        🔍 GitHub Kullanıcı Sorgulama
      </Typography>
      <Paper elevation={3} sx={{ p: 3 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card
              elevation={4}
              sx={{ backgroundColor: "#e3f2fd", borderRadius: 2 }}
            >
              <CardContent>
                <Box display="flex" alignItems="center" mb={2}>
                  <SearchIcon sx={{ mr: 1, color: "#1976d2" }} />
                  <Typography variant="h6" color="#1976d2" fontWeight="bold">
                    Kullanıcı Ara
                  </Typography>
                </Box>
                <UserSearch setHistory={setHistory} />
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card
              elevation={4}
              sx={{ backgroundColor: "#fff3e0", borderRadius: 2 }}
            >
              <CardContent>
                <Box display="flex" alignItems="center" mb={2}>
                  <HistoryIcon sx={{ mr: 1, color: "#f57c00" }} />
                  <Typography variant="h6" color="#f57c00" fontWeight="bold">
                    Arama Geçmişi
                  </Typography>
                </Box>
                <SearchHistory history={history} setHistory={setHistory} />
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}

export default App;
