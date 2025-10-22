import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProjectById } from "../services/PortfolioService";
import type { Project } from "../types/project";
import {
  Container,
  Typography,
  Box,
  CircularProgress,
  Paper,
  Chip,
  Button,
} from "@mui/material";
import { motion } from "framer-motion";

export default function ProjectDetailPage() {
  const { id } = useParams(); // /projects/:id
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      getProjectById(Number(id))
        .then((data) => setProject(data))
        .catch((err) => console.error("❌ Proje alınamadı:", err))
        .finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!project) {
    return (
      <Container sx={{ py: 6 }}>
        <Typography variant="h5" align="center">
          Proje bulunamadı ❌
        </Typography>
      </Container>
    );
  }

  return (
    <Container sx={{ py: 6 }}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <Paper
          elevation={4}
          sx={{
            p: 5,
            borderRadius: 3,
            bgcolor: "background.paper",
          }}
        >
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            {project.title}
          </Typography>

          <Typography variant="body1" sx={{ mb: 3 }}>
            {project.summary}
          </Typography>

          <Typography variant="body2" sx={{ mb: 3, opacity: 0.8 }}>
            {project.body}
          </Typography>

          <Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap" }}>
            {project.featured && (
              <Chip label="Featured" color="primary" variant="outlined" />
            )}
            {project.category && (
              <Chip label={project.category.name} variant="outlined" />
            )}
          </Box>

          <Box sx={{ display: "flex", gap: 2 }}>
            {project.url?.github && (
              <Button
                variant="outlined"
                color="inherit"
                href={project.url.github}
                target="_blank"
              >
                GitHub
              </Button>
            )}
            {project.url?.live && (
              <Button
                variant="contained"
                color="primary"
                href={project.url.live}
                target="_blank"
              >
                Live Demo
              </Button>
            )}
          </Box>
        </Paper>
      </motion.div>
    </Container>
  );
}
