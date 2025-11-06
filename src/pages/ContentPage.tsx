import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Snackbar,
  Alert,
} from "@mui/material";
import DashboardLayout from "../layouts/DasboardLayout";
import {
  getHomeContent,
  updateHomeContent,
} from "../services/PortfolioService";

export default function ContentPage() {
  const [form, setForm] = useState({
    headline: "",
    subtext: "",
    buttonText: "",
  });
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  useEffect(() => {
    getHomeContent().then(setForm);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    await updateHomeContent(form);
    setSnackbar({
      open: true,
      message: "Ana sayfa içeriği güncellendi (mock).",
      severity: "success",
    });
  };

  useEffect(() => {
    getHomeContent().then((data) => {
      console.log("📄 Gelen content verisi:", data);
      setForm(data);
    });
  }, []);

  return (
    <DashboardLayout title="Edit Home Content">
      <Paper
        sx={{
          p: 4,
          maxWidth: 600,
          mx: "auto",
          bgcolor: "#1e293b",
          color: "white",
          borderRadius: 3,
        }}
      >
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Ana Sayfa İçeriği
        </Typography>
        <TextField
          label="Başlık"
          name="headline"
          fullWidth
          margin="normal"
          value={form.headline}
          onChange={handleChange}
          InputProps={{
            sx: { bgcolor: "#0f172a", color: "white", borderRadius: 2 },
          }}
        />
        <TextField
          label="Alt Metin"
          name="subtext"
          fullWidth
          margin="normal"
          value={form.subtext}
          onChange={handleChange}
          InputProps={{
            sx: { bgcolor: "#0f172a", color: "white", borderRadius: 2 },
          }}
        />
        <TextField
          label="Buton Metni"
          name="buttonText"
          fullWidth
          margin="normal"
          value={form.buttonText}
          onChange={handleChange}
          InputProps={{
            sx: { bgcolor: "#0f172a", color: "white", borderRadius: 2 },
          }}
        />
        <Box sx={{ textAlign: "right", mt: 3 }}>
          <Button
            variant="contained"
            sx={{ bgcolor: "#3b82f6", "&:hover": { bgcolor: "#2563eb" } }}
            onClick={handleSave}
          >
            Kaydet
          </Button>
        </Box>
      </Paper>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
      >
        <Alert severity={snackbar.severity as any} sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </DashboardLayout>
  );
}
