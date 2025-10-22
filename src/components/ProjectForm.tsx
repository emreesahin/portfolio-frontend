import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControlLabel,
  Checkbox,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
} from "@mui/material";
import type { Project } from "../types/project";
import { getCategories } from "../services/PortfolioService";

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (project: Project) => void;
  editData?: Project | null;
}

export default function ProjectForm({
  open,
  onClose,
  onSave,
  editData,
}: Props) {
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [body, setBody] = useState("");
  const [urlGithub, setUrlGithub] = useState("");
  const [urlLive, setUrlLive] = useState("");
  const [featured, setFeatured] = useState(false);
  const [startedAt, setStartedAt] = useState("");
  const [endedAt, setEndedAt] = useState("");
  const [cover, setCover] = useState<File | null>(null);
  const [gallery, setGallery] = useState<File[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [categoryId, setCategoryId] = useState("");

  const makeSlug = (text: string) =>
    text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9ğüşöçıİĞÜŞÖÇ\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");

  // 🔹 Kategorileri yükle (mock)
  useEffect(() => {
    getCategories()
      .then((data) => setCategories(data))
      .catch((err) => console.error("❌ Kategoriler alınamadı:", err));
  }, []);

  // 🔹 Edit modunda formu doldur
  useEffect(() => {
    if (editData) {
      setTitle(editData.title);
      setSummary(editData.summary || "");
      setBody(editData.body || "");
      setUrlGithub(editData.url_github || "");
      setUrlLive(editData.url_live || "");
      setFeatured(editData.featured || false);
      setStartedAt(editData.started_at || "");
      setEndedAt(editData.ended_at || "");
      setCategoryId(String(editData.category_id || ""));
    } else {
      setTitle("");
      setSummary("");
      setBody("");
      setUrlGithub("");
      setUrlLive("");
      setFeatured(false);
      setStartedAt("");
      setEndedAt("");
      setCategoryId("");
      setCover(null);
      setGallery([]);
    }
  }, [editData]);

  // 🔹 Form gönderimi
  const handleSubmit = () => {
    if (!title.trim()) return alert("Lütfen bir başlık girin!");

    const slug = makeSlug(title);
    const selectedCategory = categories.find(
      (c) => c.id === Number(categoryId)
    );

    const newProject: Project = {
      id: editData?.id || Date.now(),
      title,
      summary,
      body,
      url_github: urlGithub,
      url_live: urlLive,
      featured,
      started_at: startedAt,
      ended_at: endedAt,
      cover: cover ? cover.name : undefined,
      gallery: gallery.map((f) => f.name),
      slug,
      category_id: Number(categoryId) || undefined,
      category: selectedCategory
        ? { id: selectedCategory.id, name: selectedCategory.name }
        : undefined,
    };

    onSave(newProject);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>
        {editData ? "Proje Düzenle" : "Yeni Proje Ekle"}
      </DialogTitle>
      <DialogContent dividers>
        <TextField
          margin="dense"
          label="Başlık"
          fullWidth
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <FormControl fullWidth margin="dense">
          <InputLabel>Kategori</InputLabel>
          <Select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            label="Kategori"
          >
            {categories.map((cat) => (
              <MenuItem key={cat.id} value={cat.id}>
                {cat.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <TextField
          margin="dense"
          label="Özet"
          fullWidth
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
        />
        <TextField
          margin="dense"
          label="Detaylı Açıklama"
          fullWidth
          multiline
          rows={4}
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
        <TextField
          margin="dense"
          label="GitHub URL"
          fullWidth
          value={urlGithub}
          onChange={(e) => setUrlGithub(e.target.value)}
        />
        <TextField
          margin="dense"
          label="Canlı URL"
          fullWidth
          value={urlLive}
          onChange={(e) => setUrlLive(e.target.value)}
        />

        <FormControlLabel
          control={
            <Checkbox
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
            />
          }
          label="Öne Çıkar"
        />

        <TextField
          margin="dense"
          label="Başlangıç Tarihi"
          type="date"
          fullWidth
          InputLabelProps={{ shrink: true }}
          value={startedAt}
          onChange={(e) => setStartedAt(e.target.value)}
        />
        <TextField
          margin="dense"
          label="Bitiş Tarihi"
          type="date"
          fullWidth
          InputLabelProps={{ shrink: true }}
          value={endedAt}
          onChange={(e) => setEndedAt(e.target.value)}
        />

        <div style={{ marginTop: "1rem" }}>
          <label>Kapak Resmi:</label>
          <input
            type="file"
            onChange={(e) => setCover(e.target.files?.[0] || null)}
          />
        </div>
        <div style={{ marginTop: "1rem" }}>
          <label>Galeri Resimleri:</label>
          <input
            type="file"
            multiple
            onChange={(e) => setGallery(Array.from(e.target.files || []))}
          />
        </div>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Vazgeç</Button>
        <Button variant="contained" onClick={handleSubmit}>
          {editData ? "Güncelle" : "Kaydet"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
