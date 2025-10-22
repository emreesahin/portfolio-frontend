import {
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
  Box,
  IconButton,
  Button,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import GitHubIcon from "@mui/icons-material/GitHub";
import LaunchIcon from "@mui/icons-material/Launch";
import { motion } from "framer-motion";
import { useState } from "react";
import type { Project } from "../types/project";

interface Props {
  open: boolean;
  onClose: () => void;
  project: Project | null;
  getCategoryName: (id: number) => string;
}

export default function ProjectDetailModal({
  open,
  onClose,
  project,
  getCategoryName,
}: Props) {
  if (!project) return null;

  const [currentImage, setCurrentImage] = useState(0);
  const gallery =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [
          "https://picsum.photos/900/400?random=1",
          "https://picsum.photos/900/400?random=2",
          "https://picsum.photos/900/400?random=3",
        ];

  const nextImage = () =>
    setCurrentImage((prev) => (prev + 1) % gallery.length);
  const prevImage = () =>
    setCurrentImage((prev) => (prev - 1 + gallery.length) % gallery.length);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          background: "linear-gradient(180deg, #111827 0%, #1e293b 100%)", // gradient arka plan
          color: "white",
          borderRadius: 3,
          p: 2,
        },
      }}
    >
      {/* Üst Başlık */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <DialogTitle
          sx={{
            p: 0,
            fontSize: "1.7rem",
            fontWeight: "bold",
            letterSpacing: 0.5,
          }}
        >
          {project.title}
        </DialogTitle>
        <IconButton onClick={onClose} sx={{ color: "white" }}>
          <CloseIcon />
        </IconButton>
      </Box>

      <DialogContent>
        {/* 🎞️ Slider */}
        <Box
          sx={{
            position: "relative",
            borderRadius: 2,
            overflow: "hidden",
            mb: 3,
            height: 350,
          }}
        >
          <motion.img
            key={currentImage}
            src={gallery[currentImage]}
            alt={project.title}
            className="w-full h-full object-cover rounded-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          />

          {/* Slider kontrolleri */}
          <button
            onClick={prevImage}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white px-3 py-2 rounded-full text-lg"
          >
            ‹
          </button>
          <button
            onClick={nextImage}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white px-3 py-2 rounded-full text-lg"
          >
            ›
          </button>

          {/* Küçük nokta göstergeleri */}
          <Box
            sx={{
              position: "absolute",
              bottom: 10,
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              gap: 1,
            }}
          >
            {gallery.map((_, i) => (
              <Box
                key={i}
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  backgroundColor: i === currentImage ? "#60a5fa" : "#64748b",
                  transition: "0.3s",
                }}
              />
            ))}
          </Box>
        </Box>

        {/* 🏷️ Kategori */}
        <Typography
          variant="subtitle2"
          sx={{
            color: "#60a5fa",
            mb: 1,
            textTransform: "uppercase",
            fontWeight: 600,
          }}
        >
          {getCategoryName(project.category_id!)}
        </Typography>

        {/* 🧾 Açıklama */}
        <Typography
          variant="body1"
          sx={{
            mb: 3,
            color: "gray.300",
            lineHeight: 1.6,
            fontSize: "1rem",
          }}
        >
          {project.summary ||
            "This project does not have a detailed description yet."}
        </Typography>

        {/* 💻 Link Butonları */}
        <Box sx={{ display: "flex", gap: 2 }}>
          {project.url_github && (
            <Button
              variant="contained"
              startIcon={<GitHubIcon />}
              color="primary"
              onClick={() => window.open(project.url_github, "_blank")}
              sx={{ fontWeight: 600 }}
            >
              GitHub
            </Button>
          )}
          {project.url_live && (
            <Button
              variant="outlined"
              startIcon={<LaunchIcon />}
              sx={{
                borderColor: "#60a5fa",
                color: "#60a5fa",
                fontWeight: 600,
                "&:hover": {
                  backgroundColor: "#60a5fa22",
                  borderColor: "#60a5fa",
                },
              }}
              onClick={() => window.open(project.url_live, "_blank")}
            >
              Live Demo
            </Button>
          )}
        </Box>
      </DialogContent>
    </Dialog>
  );
}
