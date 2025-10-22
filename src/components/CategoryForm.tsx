import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  CircularProgress,
} from "@mui/material";
import { addCategory } from "../services/PortfolioService";

interface Props {
  open: boolean;
  onClose: () => void;
  onCategoryAdded: () => void; // kategori eklendikten sonra listeyi yenilemek için
}

export default function CategoryForm({
  open,
  onClose,
  onCategoryAdded,
}: Props) {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!name.trim()) {
      alert("Kategori adı boş olamaz!");
      return;
    }

    setLoading(true);
    try {
      await addCategory(name);
      setName("");
      onCategoryAdded();
      onClose();
    } catch (err: any) {
      console.error("❌ Kategori eklenemedi:", err.response?.data || err);
      alert("Kategori eklenemedi: " + JSON.stringify(err.response?.data));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Yeni Kategori Ekle</DialogTitle>
      <DialogContent>
        <TextField
          label="Kategori Adı"
          fullWidth
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSubmit();
          }}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={loading}>
          Vazgeç
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={loading}
          startIcon={loading ? <CircularProgress size={18} /> : null}
        >
          Kaydet
        </Button>
      </DialogActions>
    </Dialog>
  );
}
