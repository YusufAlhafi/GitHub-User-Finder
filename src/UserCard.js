import React from "react";
import {
  Card,
  CardContent,
  Avatar,
  Typography,
  Stack,
  Chip,
  Button,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";

// 🔹 Kullanıcı bilgilerini ve depolarını gösteren UserCard bileşeni
function UserCard({ userData, repos }) {
  // Kullanıcı verisi yoksa bileşeni render etme
  if (!userData) return null;

  return (
    <>
      <Card sx={{ mb: 4 }}>
        <CardContent sx={{ display: "flex", flexDirection: "column" }}>
          <Stack direction="row" spacing={3} alignItems="center">
            <Avatar src={userData.avatar_url} sx={{ width: 80, height: 80 }} />
            <div>
              <Typography variant="h6">
                {userData.name} ({userData.login})
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {userData.bio}
              </Typography>

              <Stack direction="row" spacing={2} mt={1}>
                <Chip label={`👥 ${userData.followers} Takipçi`} />
                <Chip label={`📦 ${userData.public_repos} Repo`} />
              </Stack>

              <Button
                href={userData.html_url}
                target="_blank"
                variant="outlined"
                size="small"
                sx={{ mt: 2 }}
              >
                GitHub Profiline Git
              </Button>
            </div>
          </Stack>
        </CardContent>
      </Card>

      {/* 📂 Kullanıcının public repolarını listeleyen kart */}
      {repos && repos.length > 0 && (
        <Card>
          <CardContent>
            <Typography variant="h5" gutterBottom>
              📂 Public Repositories
            </Typography>
            <List>
              {repos.map((repo) => (
                <ListItem
                  key={repo.id}
                  component="a"
                  href={repo.html_url}
                  target="_blank"
                  divider
                  button
                >
                  <ListItemAvatar>
                    <Avatar>
                      <StarIcon />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={repo.name}
                    secondary={`⭐ ${repo.stargazers_count} | ${
                      repo.language || "Dil Yok"
                    }`}
                  />
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
      )}
    </>
  );
}

export default UserCard;
