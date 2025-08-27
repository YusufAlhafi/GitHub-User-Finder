import React, { useState } from "react";
import { TextField, Button, Stack, Alert } from "@mui/material";
import UserCard from "./UserCard";

// 🔎 Kullanıcı arama ve GitHub API'den veri çekme bileşeni
function UserSearch({ setHistory }) {
  const [username, setUsername] = useState(""); // Kullanıcı adı inputu
  const [userData, setUserData] = useState(null); // Kullanıcı bilgileri
  const [repos, setRepos] = useState([]); // Kullanıcının repos listesi
  const [error, setError] = useState(null); // Hata mesajı

  //  GitHub API'den kullanıcı bilgilerini getiren fonksiyon
  const fetchUser = async () => {
    try {
      setError(null);
      setUserData(null);
      setRepos([]);

      // Kullanıcı bilgilerini getir
      const userRes = await fetch(`https://api.github.com/users/${username}`);
      if (!userRes.ok) {
        setError("❌ Kullanıcı bulunamadı!");
        return;
      }
      const user = await userRes.json();
      setUserData(user);

      // Kullanıcının reposlarını getir
      const reposRes = await fetch(
        `https://api.github.com/users/${username}/repos`
      );
      const reposData = await reposRes.json();
      setRepos(reposData);

      // Arama geçmişine kaydet (localStorage + App.js state)
      const savedHistory =
        JSON.parse(localStorage.getItem("searchHistory")) || [];
      if (!savedHistory.includes(username)) {
        const newHistory = [username, ...savedHistory];
        localStorage.setItem("searchHistory", JSON.stringify(newHistory));
        setHistory(newHistory);
      }
    } catch (err) {
      setError("Bir hata oluştu!");
    }
  };

  return (
    <>
      <Stack direction="row" spacing={2} justifyContent="center" mb={3}>
        <TextField
          label="Kullanıcı adı"
          variant="outlined"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <Button variant="contained" onClick={fetchUser}>
          Ara
        </Button>
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}
      {userData && <UserCard userData={userData} repos={repos} />}
    </>
  );
}

export default UserSearch;
