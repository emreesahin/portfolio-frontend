import type { ReactNode } from "react";
import {
  Box,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  Button,
  Divider,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import WorkIcon from "@mui/icons-material/Work";
import CategoryIcon from "@mui/icons-material/Category";
import PersonIcon from "@mui/icons-material/Person";
import LogoutIcon from "@mui/icons-material/Logout";
import { useNavigate, useLocation } from "react-router-dom";

const drawerWidth = 240;

interface Props {
  children: ReactNode;
  title?: string;
}

export default function DashboardLayout({ children, title }: Props) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
    { text: "Projects", icon: <WorkIcon />, path: "/dashboard/projects" },
    {
      text: "Categories",
      icon: <CategoryIcon />,
      path: "/dashboard/categories",
    },
    { text: "Profile", icon: <PersonIcon />, path: "/dashboard/profile" },
  ];

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <CssBaseline />

      {/* 🔹 Üst Bar */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          background: "linear-gradient(90deg, #1e293b, #111827)",
          color: "white",
          boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
        }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap sx={{ fontWeight: "bold" }}>
            {title || "Admin Dashboard"}
          </Typography>
        </Toolbar>
      </AppBar>

      {/* 🔹 Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
            background: "linear-gradient(180deg, #0f172a 0%, #1e293b 100%)",
            color: "white",
            borderRight: "1px solid rgba(255,255,255,0.05)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            p: 2,
          },
        }}
      >
        <Box>
          <Toolbar />
          <Box sx={{ flexGrow: 1 }}>
            {menuItems.map((item, index) => {
              const isActive = location.pathname === item.path;

              return (
                <Button
                  key={index}
                  startIcon={item.icon}
                  onClick={() => navigate(item.path)}
                  fullWidth
                  sx={{
                    justifyContent: "flex-start",
                    mb: 1,
                    textTransform: "none",
                    borderRadius: 2,
                    px: 2,
                    py: 1.5,
                    fontWeight: 500,
                    color: isActive ? "#60a5fa" : "white",
                    backgroundColor: isActive
                      ? "rgba(96,165,250,0.15)"
                      : "transparent",
                    "&:hover": {
                      backgroundColor: "rgba(96,165,250,0.2)",
                      color: "#60a5fa",
                    },
                    transition: "all 0.2s ease",
                  }}
                >
                  {item.text}
                </Button>
              );
            })}
          </Box>
        </Box>

        <Box>
          <Divider sx={{ bgcolor: "rgba(255,255,255,0.1)", my: 2 }} />
          <Button
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
            fullWidth
            sx={{
              justifyContent: "flex-start",
              textTransform: "none",
              borderRadius: 2,
              px: 2,
              py: 1.5,
              color: "white",
              "&:hover": {
                backgroundColor: "rgba(239,68,68,0.2)",
                color: "#ef4444",
              },
            }}
          >
            Logout
          </Button>
        </Box>
      </Drawer>

      {/* 🔹 İçerik Alanı */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          background: "linear-gradient(to bottom, #0f172a, #000)",
          color: "white",
          p: 4,
        }}
      >
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
}
