import { Typography, Box, Grid, Paper, CircularProgress } from "@mui/material";
import { motion } from "framer-motion";
import DashboardLayout from "../layouts/DasboardLayout";
import { useEffect, useState } from "react";
import { getUserProfile } from "../services/PortfolioService";
import {
  WorkOutline,
  CategoryOutlined,
  MailOutline,
} from "@mui/icons-material";

interface UserData {
  id: number;
  name: string;
  email: string;
  roles: string[];
  stats: {
    projects: number;
    categories: number;
    messages: number;
  };
}

export default function DashboardPage() {
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUserProfile()
      .then((data) => setUser(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading || !user) {
    return (
      <DashboardLayout title="Dashboard">
        <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
          <CircularProgress />
        </Box>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Dashboard">
      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(to bottom, #0f172a, #000)",
          color: "white",
          py: 8,
          px: 4,
        }}
      >
        {/* Başlık */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Hoş geldin, {user.name}! 👋
          </Typography>
          <Typography variant="body1" color="gray.300">
            Email: {user.email}
          </Typography>
          <Typography variant="body1" color="gray.400">
            Rol: {user.roles[0]}
          </Typography>
        </motion.div>

        {/* İstatistik Kartları */}
        <Grid container spacing={3} sx={{ mt: 5 }}>
          {[
            {
              title: "Toplam Proje",
              value: user.stats.projects,
              icon: <WorkOutline fontSize="large" />,
              color: "#3b82f6",
            },
            {
              title: "Kategoriler",
              value: user.stats.categories,
              icon: <CategoryOutlined fontSize="large" />,
              color: "#10b981",
            },
            {
              title: "Mesajlar",
              value: user.stats.messages,
              icon: <MailOutline fontSize="large" />,
              color: "#f59e0b",
            },
          ].map((item, index) => (
            <Grid>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
              >
                <Paper
                  elevation={4}
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    background: "rgba(30,41,59,0.85)",
                    backdropFilter: "blur(8px)",
                    color: "white",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 1,
                    border: "1px solid rgba(148,163,184,0.15)",
                    transition: "0.3s",
                    "&:hover": {
                      transform: "translateY(-5px)",
                      boxShadow: `0 0 20px ${item.color}55`,
                    },
                  }}
                >
                  <Box sx={{ color: item.color }}>{item.icon}</Box>
                  <Typography variant="h5" fontWeight="bold">
                    {item.value}
                  </Typography>
                  <Typography color="gray.300">{item.title}</Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Box>
    </DashboardLayout>
  );
}
