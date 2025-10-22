import { useEffect, useState } from "react";
import {
  getProjects,
  addProject,
  deleteProject,
} from "../services/PortfolioService";
import type { Project } from "../types/project";
import {
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
  TableContainer,
} from "@mui/material";
import DashboardLayout from "../layouts/DasboardLayout";
import ProjectForm from "../components/ProjectForm";
import toast from "react-hot-toast";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [openForm, setOpenForm] = useState(false);
  const [editProject, setEditProject] = useState<Project | null>(null);

  const loadProjects = async () => {
    const list = await getProjects();
    setProjects(list);
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleSave = async (project: Project) => {
    if (editProject) {
      // Edit mode
      setProjects((prev) =>
        prev.map((p) => (p.id === project.id ? project : p))
      );
      toast.success("✅ Project updated (mock)");
    } else {
      // Add mode
      const newProj = await addProject(project);
      setProjects((prev) => [...prev, newProj]);
      toast.success("✅ Project added (mock)");
    }
  };

  const handleDelete = async (id: number) => {
    await deleteProject(id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
    toast.error("🗑️ Project deleted (mock)");
  };

  return (
    <DashboardLayout title="Manage Projects">
      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(to bottom, #0f172a, #000)",
          color: "white",
          py: 5,
          px: 3,
          borderRadius: 3,
        }}
      >
        {/* Başlık */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography variant="h4" fontWeight="bold">
            Manage Projects
          </Typography>
          <Button
            variant="contained"
            sx={{
              bgcolor: "#3b82f6",
              "&:hover": { bgcolor: "#2563eb" },
              borderRadius: 2,
            }}
            onClick={() => {
              setEditProject(null);
              setOpenForm(true);
            }}
          >
            + Add Project
          </Button>
        </Box>

        {/* Tablo */}
        <TableContainer
          component={Paper}
          sx={{
            background: "rgba(30,41,59,0.9)",
            borderRadius: 2,
            backdropFilter: "blur(10px)",
          }}
        >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ color: "#60a5fa" }}>Title</TableCell>
                <TableCell sx={{ color: "#60a5fa" }}>Category</TableCell>
                <TableCell sx={{ color: "#60a5fa" }}>Featured</TableCell>
                <TableCell align="right" sx={{ color: "#60a5fa" }}>
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {projects.length > 0 ? (
                projects.map((proj) => (
                  <TableRow key={proj.id}>
                    <TableCell>{proj.title}</TableCell>
                    <TableCell>{proj.category?.name ?? "-"}</TableCell>
                    <TableCell>{proj.featured ? "✅ Yes" : "—"}</TableCell>
                    <TableCell align="right">
                      <Button
                        size="small"
                        variant="outlined"
                        sx={{ color: "#60a5fa", borderColor: "#334155", mr: 1 }}
                        onClick={() => {
                          setEditProject(proj);
                          setOpenForm(true);
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        size="small"
                        color="error"
                        variant="outlined"
                        onClick={() => handleDelete(proj.id!)}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} align="center">
                    No projects found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      {/* ✅ Modal (Hem ekleme hem düzenleme için) */}
      <ProjectForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        onSave={handleSave}
        editData={editProject}
      />
    </DashboardLayout>
  );
}
