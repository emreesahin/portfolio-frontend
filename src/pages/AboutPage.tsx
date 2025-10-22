import {
  Container,
  Typography,
  Box,
  Paper,
  Chip,
  Avatar,
  Grid,
  CircularProgress,
} from "@mui/material";
import { motion } from "framer-motion";
import Layout from "../layouts/Layout";
import { useEffect, useState } from "react";
import { getAboutData } from "../services/PortfolioService";

interface AboutData {
  name: string;
  role: string;
  avatar: string;
  bio: string[];
  skills: Record<string, string[]>;
}

export default function AboutPage() {
  const [about, setAbout] = useState<AboutData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAboutData()
      .then((data) => setAbout(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading || !about) {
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
      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(to bottom, #0f172a, #000)",
          color: "white",
          py: 10,
        }}
      >
        <Container>
          {/* 👤 Avatar & Info */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            style={{ textAlign: "center", marginBottom: "3rem" }}
          >
            <Avatar
              src={about.avatar}
              alt={about.name}
              sx={{
                width: 140,
                height: 140,
                mx: "auto",
                mb: 3,
                border: "3px solid #3b82f6",
                boxShadow: "0 0 30px rgba(59,130,246,0.4)",
              }}
            />
            <Typography variant="h4" fontWeight="bold">
              {about.name}
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: "#60a5fa",
                mt: 1,
                fontStyle: "italic",
              }}
            >
              {about.role}
            </Typography>
          </motion.div>

          {/* 💬 Bio */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Paper
              elevation={4}
              sx={{
                p: 5,
                background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
                color: "white",
                borderRadius: 3,
              }}
            >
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
                About Me
              </Typography>

              {about.bio.map((paragraph, i) => (
                <Typography
                  key={i}
                  variant="body1"
                  paragraph
                  sx={{ opacity: 0.9, lineHeight: 1.7 }}
                >
                  {paragraph}
                </Typography>
              ))}
            </Paper>
          </motion.div>

          {/* ⚙️ Skills Bölümü */}
          <Box mt={8}>
            <Typography
              variant="h4"
              fontWeight="bold"
              gutterBottom
              align="center"
              sx={{
                background: "linear-gradient(90deg, #60a5fa, #9333ea)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Skills & Technologies
            </Typography>

            <Grid container spacing={3} justifyContent="center">
              {Object.entries(about.skills).map(([category, items], index) => (
                <Grid>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.15 }}
                  >
                    <Paper
                      elevation={3}
                      sx={{
                        p: 3,
                        borderRadius: 3,
                        bgcolor: "#1e293b",
                        height: "100%",
                      }}
                    >
                      <Typography
                        variant="h6"
                        fontWeight="bold"
                        gutterBottom
                        sx={{ color: "primary.main" }}
                      >
                        {category}
                      </Typography>
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                        {items.map((skill) => (
                          <Chip
                            key={skill}
                            label={skill}
                            variant="outlined"
                            sx={{
                              borderColor: "primary.main",
                              color: "primary.main",
                              fontWeight: "bold",
                            }}
                            component={motion.div}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                          />
                        ))}
                      </Box>
                    </Paper>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Container>
      </Box>
    </Layout>
  );
}
