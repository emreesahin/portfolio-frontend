import { useEffect, useState } from "react";
import {
  CircularProgress,
  Avatar,
  Typography,
  Box,
  Paper,
  Divider,
  Button,
  TextField,
  Snackbar,
  Alert,
} from "@mui/material";
import { motion } from "framer-motion";
import type { UserProfile } from "../types/user";
import { getProfile } from "../services/PortfolioService";
import DashboardLayout from "../layouts/DasboardLayout";

export default function ProfilePage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [passwordMode, setPasswordMode] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    summary: "",
    role: "",
  });

  const [passwordForm, setPasswordForm] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({ open: false, message: "", severity: "success" });

  useEffect(() => {
    getProfile()
      .then((data) => {
        setUser(data);
        setForm({
          name: data.name || "",
          email: data.email || "",
          summary: data.summary || "",
          role: data.role || "",
        });
      })
      .catch((err) => console.error("❌ Profil yüklenemedi:", err))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setUser((prev) =>
      prev
        ? {
            ...prev,
            name: form.name,
            email: form.email,
            summary: form.summary,
            role: form.role,
          }
        : null
    );
    setEditMode(false);
    setSnackbar({
      open: true,
      message: "Profil bilgileri başarıyla güncellendi.",
      severity: "success",
    });
  };

  const handlePasswordSave = () => {
    if (passwordForm.new !== passwordForm.confirm) {
      setSnackbar({
        open: true,
        message: "Yeni şifreler eşleşmiyor.",
        severity: "error",
      });
      return;
    }

    // mock update
    setPasswordForm({ current: "", new: "", confirm: "" });
    setPasswordMode(false);
    setSnackbar({
      open: true,
      message: "Şifre başarıyla güncellendi.",
      severity: "success",
    });
  };

  if (loading)
    return (
      <DashboardLayout title="Profile">
        <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
          <CircularProgress />
        </Box>
      </DashboardLayout>
    );

  if (!user)
    return (
      <DashboardLayout title="Profile">
        <Typography align="center" sx={{ mt: 10 }}>
          Kullanıcı bulunamadı.
        </Typography>
      </DashboardLayout>
    );

  return (
    <DashboardLayout title="Profile">
      <Box
        component={motion.div}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "80vh",
        }}
      >
        <Paper
          elevation={4}
          sx={{
            p: 5,
            width: "100%",
            maxWidth: 500,
            background: "linear-gradient(135deg, #1e293b, #0f172a)",
            color: "white",
            borderRadius: 4,
          }}
        >
          {/* Avatar */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              mb: 4,
            }}
          >
            <Avatar
              src={user.avatar}
              alt={user.name}
              sx={{
                width: 100,
                height: 100,
                mb: 2,
                border: "3px solid #3b82f6",
              }}
            />
            <Typography variant="h5" fontWeight="bold">
              {user.name}
            </Typography>
            <Typography variant="body2" color="gray.300">
              {user.role || "—"}
            </Typography>
          </Box>

          <Divider sx={{ mb: 3, borderColor: "#334155" }} />

          {/* Profil Formu */}
          {!editMode && !passwordMode && (
            <>
              <Typography sx={{ mb: 1 }}>
                <strong>Email:</strong> {user.email ?? "—"}
              </Typography>
              {user.summary && (
                <Typography sx={{ mb: 1 }}>
                  <strong>Özet:</strong> {user.summary}
                </Typography>
              )}
              <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
                <Button
                  fullWidth
                  variant="contained"
                  sx={{
                    bgcolor: "#3b82f6",
                    "&:hover": { bgcolor: "#2563eb" },
                  }}
                  onClick={() => setEditMode(true)}
                >
                  Profili Düzenle
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
                  sx={{
                    color: "white",
                    borderColor: "#475569",
                    "&:hover": { borderColor: "#93c5fd" },
                  }}
                  onClick={() => setPasswordMode(true)}
                >
                  Şifre Değiştir
                </Button>
              </Box>
            </>
          )}

          {/* Profil Düzenleme */}
          {editMode && (
            <>
              <TextField
                label="Ad"
                name="name"
                value={form.name}
                onChange={handleChange}
                fullWidth
                margin="dense"
                InputProps={{
                  sx: {
                    bgcolor: "#1e293b",
                    color: "white",
                    borderRadius: 2,
                  },
                }}
              />
              <TextField
                label="Email"
                name="email"
                value={form.email}
                onChange={handleChange}
                fullWidth
                margin="dense"
                InputProps={{
                  sx: {
                    bgcolor: "#1e293b",
                    color: "white",
                    borderRadius: 2,
                  },
                }}
              />
              <TextField
                label="Rol"
                name="role"
                value={form.role}
                onChange={handleChange}
                fullWidth
                margin="dense"
                InputProps={{
                  sx: {
                    bgcolor: "#1e293b",
                    color: "white",
                    borderRadius: 2,
                  },
                }}
              />
              <TextField
                label="Özet"
                name="summary"
                value={form.summary}
                onChange={handleChange}
                multiline
                rows={3}
                fullWidth
                margin="dense"
                InputProps={{
                  sx: {
                    bgcolor: "#1e293b",
                    color: "white",
                    borderRadius: 2,
                  },
                }}
              />
              <Box
                sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}
              >
                <Button
                  variant="outlined"
                  color="inherit"
                  onClick={() => setEditMode(false)}
                >
                  Vazgeç
                </Button>
                <Button
                  variant="contained"
                  sx={{
                    bgcolor: "#3b82f6",
                    "&:hover": { bgcolor: "#2563eb" },
                  }}
                  onClick={handleSave}
                >
                  Kaydet
                </Button>
              </Box>
            </>
          )}

          {/* Şifre Değiştirme */}
          {passwordMode && (
            <>
              <TextField
                label="Mevcut Şifre"
                name="current"
                type="password"
                value={passwordForm.current}
                onChange={handlePasswordChange}
                fullWidth
                margin="dense"
                InputProps={{
                  sx: { bgcolor: "#1e293b", color: "white", borderRadius: 2 },
                }}
              />
              <TextField
                label="Yeni Şifre"
                name="new"
                type="password"
                value={passwordForm.new}
                onChange={handlePasswordChange}
                fullWidth
                margin="dense"
                InputProps={{
                  sx: { bgcolor: "#1e293b", color: "white", borderRadius: 2 },
                }}
              />
              <TextField
                label="Yeni Şifre (Tekrar)"
                name="confirm"
                type="password"
                value={passwordForm.confirm}
                onChange={handlePasswordChange}
                fullWidth
                margin="dense"
                InputProps={{
                  sx: { bgcolor: "#1e293b", color: "white", borderRadius: 2 },
                }}
              />
              <Box
                sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}
              >
                <Button
                  variant="outlined"
                  color="inherit"
                  onClick={() => setPasswordMode(false)}
                >
                  Vazgeç
                </Button>
                <Button
                  variant="contained"
                  sx={{
                    bgcolor: "#3b82f6",
                    "&:hover": { bgcolor: "#2563eb" },
                  }}
                  onClick={handlePasswordSave}
                >
                  Güncelle
                </Button>
              </Box>
            </>
          )}
        </Paper>
      </Box>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
      >
        <Alert severity={snackbar.severity} sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </DashboardLayout>
  );
}
