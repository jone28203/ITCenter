// src/pages/admin/NewsAdmin.tsx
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
  MenuItem,
} from "@mui/material";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { Edit, Delete } from "@mui/icons-material";
import type { ProjectImg } from "../models/ProjectImg";
import { ProjectImgApi } from "../api/axios";
import { ProjectApi } from "../api/axios";
import type { Project } from "../models/Project";
const ProjectimgAdmin: React.FC = () => {
  const [newsList, setNewsList] = useState<ProjectImg[]>([]);
  const [categories, setCategories] = useState<Project[]>([]);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    projectId: 0,

    caption: "",
    imageFile: null as File | null,
  });

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });

  const fetchNews = async () => {
    try {
      const res = await ProjectImgApi.getAllProjectImgs();
      setNewsList(res.data);
    } catch (err) {
      showSnackbar("Lỗi khi lấy tin tức", "error");
    }
  };
  const fetchCategories = async () => {
    try {
      const res = await ProjectApi.getAllProjects();
      setCategories(res.data || []);
    } catch (err) {
      console.error("Lỗi lấy categories:", err);
    }
  };

  useEffect(() => {
    fetchNews();
    fetchCategories();
  }, []);

  const handleOpen = (news?: ProjectImg) => {
    if (news) {
      setEditingId(news.id);
      setFormData({
        projectId: news.projectId,
        caption: news.caption,
        imageFile: null,
      });
    } else {
      setEditingId(null);
      setFormData({
        projectId: 0,
        caption: "",
        imageFile: null,
      }); // reset form
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      projectId: 0,
        caption: "",
        imageFile: null,
    });
    setEditingId(null);
  };

  const showSnackbar = (message: string, severity: "success" | "error") => {
    setSnackbar({ open: true, message, severity });
  };

  const handleSubmit = async () => {
    if (!formData.projectId || !formData.caption) {
      showSnackbar("Vui lòng điền đầy đủ thông tin", "error");
      return;
    }

    const data = new FormData();
    data.append("caption", formData.caption);
    data.append("projectId", formData.projectId.toString());
   
   
    if (formData.imageFile) {
      data.append("imageFile", formData.imageFile);
    }

    try {
      if (editingId === null) {
        await ProjectImgApi.createProjectImg(data);
        showSnackbar("Thêm tin tức thành công", "success");
      } else {
        await ProjectImgApi.updateProjectImg(editingId, data);
        showSnackbar("Cập nhật tin tức thành công", "success");
      }
      fetchNews();
      handleClose();
    } catch (err) {
      showSnackbar("Lỗi khi lưu tin tức", "error");
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Xóa tin tức này?")) {
      try {
        await ProjectImgApi.deleteProjectImg(id);
        fetchNews();
        showSnackbar("Xóa tin tức thành công", "success");
      } catch (err) {
        showSnackbar("Lỗi khi xóa tin tức", "error");
      }
    }
  };

  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "caption", headerName: "Tiêu đề", flex: 1 },
    { field: "projectName", headerName: "Project", flex: 2 },
   
    {
      field: "createdAt",
      headerName: "Ngày tạo",
      width: 180,
      renderCell: (params) =>
        new Date(params.row.createdAt).toLocaleString("vi-VN"),
    },
 
   
    {
      field: "imageUrl",
      headerName: "Ảnh",
      width: 120,
      renderCell: (params) =>
        params.value ? (
          <img
            src={`https://localhost:7242${params.value}`}
            alt="news"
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
      renderCell: (params) => (
        <Box display="flex" justifyContent="center" gap={1}>
          <IconButton
            size="small"
            color="primary"
            onClick={() => handleOpen(params.row)}
          >
            <Edit fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            color="error"
            onClick={() => handleDelete(params.row.id)}
          >
            <Delete fontSize="small" />
          </IconButton>
        </Box>
      ),
    },
  ];

  return (
    <Box p={3}>
      <h2 className="text-2xl font-bold mb-4">Quản lý Hình Ảnh Dự Án</h2>

      <Button
        variant="contained"
        color="primary"
        onClick={() => handleOpen()}
        sx={{ mb: 2 }}
      >
        Thêm Hình Ảnh Dự Án
      </Button>

      <Box style={{ height: 500, width: "100%" }}>
        <DataGrid
          rows={newsList}
          columns={columns}
          pageSizeOptions={[5, 10]}
          initialState={{
            pagination: { paginationModel: { pageSize: 5, page: 0 } },
          }}
        />
      </Box>

      {/* Dialog thêm/sửa */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>
          {editingId === null ? "Thêm Tin tức" : "Cập nhật Tin tức"}
        </DialogTitle>
        <DialogContent dividers>
          <TextField
            label="Tiêu đề"
            name="catption"
            value={formData.caption}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, caption: e.target.value }))
            }
            fullWidth
            margin="normal"
            required
          />
         
          
          <TextField
            label="Danh mục dụ án"
            name="projectId"
            select
            value={formData.projectId}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                projectId: Number(e.target.value),
              }))
            }
            fullWidth
            margin="normal"
            required
          >
            <MenuItem value={0}>-- Chọn danh mục --</MenuItem>
            {categories.map((c) => (
              <MenuItem key={c.id} value={c.id}>
                {c.name}
              </MenuItem>
            ))}
          </TextField>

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

      {/* Snackbar thông báo */}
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

export default ProjectimgAdmin;
