import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  CircularProgress,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import DashboardLayout from "../layouts/DasboardLayout";
import { getMessages } from "../services/PortfolioService";

interface Message {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at: string;
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null); // modal için seçili mesaj
  const [open, setOpen] = useState(false);

  useEffect(() => {
    getMessages()
      .then(setMessages)
      .catch((err) => console.error("❌ Mesajlar alınamadı:", err))
      .finally(() => setLoading(false));
  }, []);

  const handleOpen = (msg: Message) => {
    setSelectedMessage(msg);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedMessage(null);
  };

  return (
    <DashboardLayout title="Messages">
      <Box sx={{ mt: 3 }}>
        <Typography variant="h4" fontWeight="bold" sx={{ mb: 3 }}>
          İletişim Mesajları
        </Typography>

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Paper
            sx={{
              background: "rgba(255,255,255,0.04)",
              borderRadius: 2,
              overflow: "hidden",
            }}
          >
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ color: "#94a3b8" }}>Ad Soyad</TableCell>
                  <TableCell sx={{ color: "#94a3b8" }}>Email</TableCell>
                  <TableCell sx={{ color: "#94a3b8" }}>Konu</TableCell>
                  <TableCell sx={{ color: "#94a3b8" }}>Mesaj</TableCell>
                  <TableCell sx={{ color: "#94a3b8" }}>Tarih</TableCell>
                  <TableCell sx={{ color: "#94a3b8", textAlign: "right" }}>
                    İşlemler
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {messages.length > 0 ? (
                  messages.map((msg) => (
                    <TableRow
                      key={msg.id}
                      sx={{
                        "&:hover": {
                          backgroundColor: "rgba(255,255,255,0.03)",
                        },
                      }}
                    >
                      <TableCell>{msg.name}</TableCell>
                      <TableCell>{msg.email}</TableCell>
                      <TableCell>{msg.subject}</TableCell>
                      <TableCell
                        sx={{
                          maxWidth: 280,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {msg.message}
                      </TableCell>
                      <TableCell>
                        {new Date(msg.created_at).toLocaleString("tr-TR")}
                      </TableCell>
                      <TableCell align="right">
                        <Button
                          variant="outlined"
                          size="small"
                          sx={{
                            color: "#60a5fa",
                            borderColor: "#60a5fa",
                            textTransform: "none",
                            "&:hover": {
                              backgroundColor: "rgba(96,165,250,0.1)",
                              borderColor: "#3b82f6",
                            },
                          }}
                          onClick={() => handleOpen(msg)}
                        >
                          Detay
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} align="center">
                      Henüz mesaj yok.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Paper>
        )}
      </Box>

      {/* 🟦 Mesaj Detay Modalı */}
      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            background: "linear-gradient(145deg, #1e293b, #0f172a)",
            color: "white",
            borderRadius: 3,
          },
        }}
      >
        <DialogTitle sx={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          Mesaj Detayı
        </DialogTitle>
        <DialogContent dividers>
          {selectedMessage && (
            <>
              <Typography sx={{ mb: 1 }}>
                <strong>Ad Soyad:</strong> {selectedMessage.name}
              </Typography>
              <Typography sx={{ mb: 1 }}>
                <strong>Email:</strong> {selectedMessage.email}
              </Typography>
              <Typography sx={{ mb: 1 }}>
                <strong>Konu:</strong> {selectedMessage.subject}
              </Typography>
              <Typography sx={{ mb: 1, whiteSpace: "pre-line" }}>
                <strong>Mesaj:</strong> <br />
                {selectedMessage.message}
              </Typography>
              <Typography sx={{ mt: 2, color: "gray" }}>
                <strong>Gönderim Tarihi:</strong>{" "}
                {new Date(selectedMessage.created_at).toLocaleString("tr-TR")}
              </Typography>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleClose}
            variant="contained"
            sx={{
              bgcolor: "#3b82f6",
              "&:hover": { bgcolor: "#2563eb" },
              textTransform: "none",
            }}
          >
            Kapat
          </Button>
        </DialogActions>
      </Dialog>
    </DashboardLayout>
  );
}
