import {
  Container,
  Typography,
  Box,
  Paper,
  TextField,
  Button,
  IconButton,
  CircularProgress,
} from "@mui/material";
import { motion } from "framer-motion";
import { GitHub, LinkedIn, Email } from "@mui/icons-material";
import Layout from "../layouts/Layout";
import { useEffect, useState } from "react";
import { getContactData } from "../services/PortfolioService";
import toast from "react-hot-toast";

interface ContactData {
  title: string;
  subtitle: string;
  socials: {
    github: string;
    linkedin: string;
    email: string;
  };
  form: {
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    buttonText: string;
  };
}

export default function ContactPage() {
  const [contact, setContact] = useState<ContactData | null>(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    getContactData()
      .then((data) => setContact(data))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);

    setTimeout(() => {
      toast.success("✅ Message sent (mock)!");
      setSending(false);
    }, 1200);
  };

  if (loading || !contact) {
    return (
      <Layout>
        <Box sx={{ display: "flex", justifyContent: "center", mt: 20 }}>
          <CircularProgress />
        </Box>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* 🔹 Arka Plan — diğer sayfalarla birebir gradient */}
      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(to bottom, #0f172a, #000)",
          color: "white",
          display: "flex",
          alignItems: "center",
          py: 10,
        }}
      >
        <Container maxWidth="md">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* 🧊 Hafif blur’lu Paper */}
            <Paper
              elevation={4}
              sx={{
                p: 6,
                textAlign: "center",
                borderRadius: 4,
                background: "rgba(30, 41, 59, 0.7)", // koyu blur efekti
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(148,163,184,0.2)",
              }}
            >
              {/* Başlık */}
              <Typography
                variant="h3"
                fontWeight="bold"
                gutterBottom
                sx={{
                  background: "linear-gradient(90deg, #60a5fa, #9333ea)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {contact.title}
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  opacity: 0.85,
                  maxWidth: 600,
                  mx: "auto",
                  mb: 3,
                }}
              >
                {contact.subtitle}
              </Typography>

              {/* Sosyal ikonlar */}
              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  justifyContent: "center",
                  mb: 4,
                }}
              >
                <IconButton
                  component="a"
                  href={contact.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    color: "white",
                    transition: "0.3s",
                    "&:hover": { color: "#60a5fa" },
                  }}
                >
                  <GitHub />
                </IconButton>

                <IconButton
                  component="a"
                  href={contact.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    color: "#0A66C2",
                    transition: "0.3s",
                    "&:hover": { color: "#60a5fa" },
                  }}
                >
                  <LinkedIn />
                </IconButton>

                <IconButton
                  component="a"
                  href={contact.socials.email}
                  sx={{
                    color: "#EA4335",
                    transition: "0.3s",
                    "&:hover": { color: "#60a5fa" },
                  }}
                >
                  <Email />
                </IconButton>
              </Box>

              {/* İletişim Formu */}
              <Box
                component="form"
                noValidate
                autoComplete="off"
                onSubmit={handleSubmit}
                sx={{
                  display: "grid",
                  gap: 2,
                  maxWidth: 500,
                  mx: "auto",
                }}
              >
                <TextField
                  placeholder={contact.form.namePlaceholder}
                  variant="outlined"
                  fullWidth
                  required
                  InputProps={{
                    sx: {
                      bgcolor: "#1e293b",
                      borderRadius: 2,
                      color: "white",
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#334155",
                      },
                      "&:hover .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#6366f1",
                      },
                    },
                  }}
                />
                <TextField
                  placeholder={contact.form.emailPlaceholder}
                  variant="outlined"
                  fullWidth
                  type="email"
                  required
                  InputProps={{
                    sx: {
                      bgcolor: "#1e293b",
                      borderRadius: 2,
                      color: "white",
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#334155",
                      },
                      "&:hover .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#6366f1",
                      },
                    },
                  }}
                />
                <TextField
                  placeholder={contact.form.messagePlaceholder}
                  variant="outlined"
                  fullWidth
                  multiline
                  rows={4}
                  required
                  InputProps={{
                    sx: {
                      bgcolor: "#1e293b",
                      borderRadius: 2,
                      color: "white",
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#334155",
                      },
                      "&:hover .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#6366f1",
                      },
                    },
                  }}
                />
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={sending}
                  sx={{
                    mt: 2,
                    fontWeight: "bold",
                    bgcolor: "#6366f1",
                    "&:hover": { bgcolor: "#4f46e5" },
                    borderRadius: 2,
                    py: 1.5,
                  }}
                >
                  {sending ? "Sending..." : contact.form.buttonText}
                </Button>
              </Box>
            </Paper>
          </motion.div>
        </Container>
      </Box>
    </Layout>
  );
}
