import { useEffect, useState } from "react";
import { getProjects, getCategories } from "../services/PortfolioService";
import type { Project } from "../types/project";
import Layout from "../layouts/Layout";
import {
  Tabs,
  Tab,
  Box,
  CircularProgress,
  Paper,
  Typography,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import ProjectDetailModal from "../components/ProjectDetailModal";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<{ id: number; name: string }[]>(
    []
  );
  const [activeCategory, setActiveCategory] = useState<number | "All">("All");
  const [loading, setLoading] = useState(true);

  // Modal state
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  // Fetch mock data
  useEffect(() => {
    Promise.all([getProjects(), getCategories()])
      .then(([projData, catData]) => {
        setProjects(projData);
        setCategories(catData);
      })
      .finally(() => setLoading(false));
  }, []);

  // Filter projects by active tab
  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category_id === activeCategory);

  // Get category name for display
  const getCategoryName = (id: number) =>
    categories.find((c) => c.id === id)?.name || "Uncategorized";

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          {/* 🔹 Başlık */}
          <Typography
            variant="h3"
            align="center"
            fontWeight="bold"
            sx={{ mb: 6 }}
          >
            Projects
          </Typography>

          {/* 🔹 Kategori Sekmeleri */}
          <Box sx={{ display: "flex", justifyContent: "center", mb: 6 }}>
            <Tabs
              value={activeCategory}
              onChange={(_, value) => setActiveCategory(value)}
              textColor="primary"
              indicatorColor="primary"
              variant="scrollable"
              scrollButtons="auto"
              sx={{
                borderBottom: 1,
                borderColor: "divider",
                "& .MuiTab-root": {
                  textTransform: "none",
                  fontSize: 16,
                },
              }}
            >
              <Tab key="All" value="All" label="All" />
              {categories.map((cat) => (
                <Tab key={cat.id} value={cat.id} label={cat.name} />
              ))}
            </Tabs>
          </Box>

          {/* 🔹 Proje Kartları */}
          {loading ? (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
              <CircularProgress />
            </Box>
          ) : (
            <motion.div
              layout
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence>
                {filteredProjects.map((proj) => (
                  <motion.div
                    key={proj.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Paper
                      onClick={() => {
                        setSelectedProject(proj);
                        setDetailOpen(true);
                      }}
                      sx={{
                        p: 3,
                        backgroundColor: "#1e293b",
                        borderRadius: 3,
                        cursor: "pointer",
                        "&:hover": {
                          boxShadow: "0 0 20px rgba(59,130,246,0.4)",
                        },
                      }}
                    >
                      <Typography
                        variant="h6"
                        fontWeight="bold"
                        gutterBottom
                        sx={{ color: "white" }}
                      >
                        {proj.title}
                      </Typography>

                      <Typography
                        variant="body2"
                        color="gray"
                        sx={{ minHeight: 60 }}
                      >
                        {proj.summary || "No description yet."}
                      </Typography>

                      <Box
                        sx={{
                          mt: 2,
                          fontSize: 14,
                          color: "#60a5fa",
                          fontWeight: 500,
                        }}
                      >
                        {getCategoryName(proj.category_id!)}
                      </Box>
                    </Paper>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {/* 🔹 Boş Durum */}
          {!loading && filteredProjects.length === 0 && (
            <Typography align="center" color="gray" sx={{ mt: 8 }}>
              No projects found for this category.
            </Typography>
          )}
        </div>

        {/* 🔹 Detay Modal */}
        <ProjectDetailModal
          open={detailOpen}
          onClose={() => setDetailOpen(false)}
          project={selectedProject}
          getCategoryName={getCategoryName}
        />
      </div>
    </Layout>
  );
}
