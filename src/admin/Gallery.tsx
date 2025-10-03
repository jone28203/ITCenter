import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
  Snackbar,
  Alert,
} from "@mui/material";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { Edit, Delete } from "@mui/icons-material";
import type { Gallery } from "../models/Gallery";
import { GalleryApi } from "../api/axios";

const GalleryAdmin: React.FC = () => {
  const [galleries, setGalleries] = useState<Gallery[]>([]);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    imageFile: null as File | null,
  });
     const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success" as "success" | "error",
      });
      
      const showSnackbar = (message: string, severity: "success" | "error") => {
        setSnackbar({ open: true, message, severity });
      };
  const fetchGalleries = async () => {
    try {
      const res = await GalleryApi.getAllGalleries();
      setGalleries(res.data);
    } catch (err) {
     
      showSnackbar("Lỗi khi lấy danh sách gallery", "error");
    }
  };

  useEffect(() => {
    fetchGalleries();
  }, []);

  const handleOpen = (gallery?: Gallery) => {
    if (gallery) {
      setEditingId(gallery.id);
      setFormData({
        title: gallery.title,
        imageFile: null,
      });
    } else {
      setEditingId(null);
      setFormData({ title: "", imageFile: null });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingId(null);
    setFormData({ title: "", imageFile: null });
  };

  const handleSubmit = async () => {
    const data = new FormData();
    data.append("title", formData.title);
    if (formData.imageFile) {
      data.append("imageFile", formData.imageFile);
    }

    try {
      if (editingId === null) {
        await GalleryApi.createGallery(data);
        showSnackbar("Thêm gallery thành công", "success");
      } else {
        await GalleryApi.updateGallery(editingId, data);
        showSnackbar("Cập nhật gallery thành công", "success");
      }
      fetchGalleries();
      handleClose();
    } catch (err) {
      showSnackbar("Lỗi khi lưu gallery", "error");
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Xóa gallery này?")) {
      try {
        await GalleryApi.deleteGallery(id);
        showSnackbar("Xóa gallery thành công", "success");
        fetchGalleries();
      } catch (err) {
        showSnackbar("Lỗi khi xóa gallery", "error");
      }
    }
  };

  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 70 , headerAlign: "center", align: "center" },
    { field: "title", headerName: "Tiêu đề", flex: 1, headerAlign: "center", align: "center" },
    {
      field: "imageUrl",
      headerName: "Ảnh",
      width: 120,
      headerAlign: "center",
      align: "center",
      sortable: false,
      renderCell: (params) =>
        params.value ? (
          <img
            src={`https://localhost:7242${params.value}`}
            alt="gallery"
            style={{ width: "60px", height: "60px", objectFit: "cover" }}
          />
        ) : (
          "—"
        ),
    },
    {
      field: "actions",
      headerName: "Hành động",
      width: 150,
      type: "actions",
      renderCell: (params: any) => (
        <Box display="flex" alignItems="center" justifyContent="center" gap={1}>
          <IconButton size="small" color="primary" onClick={() => handleOpen(params.row)}>
            <Edit fontSize="small" />
          </IconButton>
          <IconButton size="small" color="error" onClick={() => handleDelete(params.row.id)}>
            <Delete fontSize="small" />
          </IconButton>
        </Box>
      ),
    },
  ];

  return (
    <Box p={3}>
      <h2 className="text-2xl font-bold mb-4">Quản lý Thư viện ảnh</h2>

      <Button
        variant="contained"
        color="primary"
        onClick={() => handleOpen()}
        sx={{ mb: 2 }}
      >
        Thêm ảnh
      </Button>

      <div style={{ height: 500, width: "100%" }}>
        <DataGrid
          rows={galleries}
          columns={columns}
          pageSizeOptions={[5, 10]}
          initialState={{
            pagination: { paginationModel: { pageSize: 5, page: 0 } },
          }}
        />
      </div>

      {/* Dialog thêm/sửa */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>
          {editingId === null ? "Thêm ảnh" : "Cập nhật ảnh"}
        </DialogTitle>
        <DialogContent dividers>
          <TextField
            label="Tiêu đề"
            name="title"
            value={formData.title}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, title: e.target.value }))
            }
            fullWidth
            margin="normal"
          />
          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                imageFile: e.target.files?.[0] || null,
              }))
            }
            style={{ marginTop: "16px" }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Hủy</Button>
          <Button onClick={handleSubmit} variant="contained" color="primary">
            {editingId === null ? "Thêm" : "Cập nhật"}
          </Button>
        </DialogActions>
      </Dialog>
       <Snackbar
                    open={snackbar.open}
                    autoHideDuration={3000}
                    onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
                    anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
                  >
                    <Alert severity={snackbar.severity} variant="filled">
                      {snackbar.message}
                    </Alert>
                  </Snackbar>
    </Box>
  );
};

export default GalleryAdmin;