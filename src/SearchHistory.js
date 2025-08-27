import React from "react";
import {
  List,
  ListItem,
  ListItemText,
  Typography,
  Paper,
  IconButton,
  Stack,
  Button,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

function SearchHistory({ history, setHistory }) {
  // 🔹 Tek bir öğeyi silmek için kullanilan fonksiyon 
  const handleDeleteItem = (item) => {
    const updatedHistory = history.filter((h) => h !== item);
    setHistory(updatedHistory);
    localStorage.setItem("searchHistory", JSON.stringify(updatedHistory));
  };

  // 🔹 Tüm arama geçmişini temizlemek için kullanılan fonksiyon
  const handleClearAll = () => {
    setHistory([]);
    localStorage.removeItem("searchHistory");
  };

  return (
    <Paper
      elevation={3}
      style={{ padding: "10px", height: "100%", marginTop: "20px" }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h6">📜 Arama Geçmişi</Typography>
        {history.length > 0 && (
          <Button
            variant="outlined"
            color="error"
            size="small"
            onClick={handleClearAll}
          >
            🗑️ Tümünü Sil
          </Button>
        )}
      </Stack>

      {history.length === 0 ? (
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          Henüz arama yapılmadı.
        </Typography>
      ) : (
        <List>
          {history.map((user, index) => (
            <ListItem
              key={index}
              secondaryAction={
                <IconButton
                  edge="end"
                  aria-label="delete"
                  onClick={() => handleDeleteItem(user)}
                >
                  <DeleteIcon color="error" />
                </IconButton>
              }
            >
              <ListItemText primary={user} />
            </ListItem>
          ))}
        </List>
      )}
    </Paper>
  );
}

export default SearchHistory;
