import { useEffect, useState } from "react";
import {
  Button,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Box,
} from "@mui/material";
import {
  getCategories,
  addCategory,
  deleteProject, // mock silme için örnek; ileride deleteCategory eklenebilir
} from "../services/PortfolioService";
import CategoryForm from "../components/CategoryForm";
import DashboardLayout from "../layouts/DasboardLayout";

interface Category {
  id: number;
  name: string;
}

export default function CategoryPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [open, setOpen] = useState(false);

  const loadCategories = () => {
    getCategories().then(setCategories).catch(console.error);
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleDelete = (id: number) => {
    // şu an sadece mock silme işlemi yapıyoruz
    const confirmed = confirm("Bu kategoriyi silmek istediğine emin misin?");
    if (!confirmed) return;

    // mock delete
    setCategories((prev) => prev.filter((cat) => cat.id !== id));
  };

  return (
    <DashboardLayout title="Manage Categories">
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h4" fontWeight="bold">
          Manage Categories
        </Typography>
        <Button
          variant="contained"
          sx={{ bgcolor: "#3b82f6", "&:hover": { bgcolor: "#2563eb" } }}
          onClick={() => setOpen(true)}
        >
          + Add Category
        </Button>
      </Box>

      <Paper sx={{ backgroundColor: "#1e293b", color: "white" }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ color: "#94a3b8" }}>ID</TableCell>
              <TableCell sx={{ color: "#94a3b8" }}>Category Name</TableCell>
              <TableCell sx={{ color: "#94a3b8", textAlign: "right" }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {categories.length > 0 ? (
              categories.map((cat) => (
                <TableRow
                  key={cat.id}
                  sx={{
                    "&:hover": {
                      backgroundColor: "#334155",
                    },
                  }}
                >
                  <TableCell sx={{ color: "white" }}>{cat.id}</TableCell>
                  <TableCell sx={{ color: "white" }}>{cat.name}</TableCell>
                  <TableCell sx={{ textAlign: "right" }}>
                    <Button
                      color="error"
                      size="small"
                      onClick={() => handleDelete(cat.id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={3}
                  sx={{ textAlign: "center", color: "gray", py: 3 }}
                >
                  No categories found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>

      {/* Category Ekleme Modalı */}
      <CategoryForm
        open={open}
        onClose={() => setOpen(false)}
        onCategoryAdded={loadCategories}
      />
    </DashboardLayout>
  );
}
