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
import type { Notice } from "../models/Notice";
import { NoticeApi } from "../api/axios";
import{ CategoryNoticeApi } from "../api/axios";
import type { CategoryNotice } from "../models/CategoryNotice";
const NoticeAdmin: React.FC = () => {
  const [newsList, setNewsList] = useState<Notice[]>([]);
  const [categories, setCategories] = useState<CategoryNotice[]>([]);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    categorynoticeId: 0,
    pdfFile: null as File | null,
  });

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });

  const fetchNews = async () => {
    try {
      const res = await NoticeApi.getAllNotices();
      setNewsList(res.data);
    } catch (err) {
      showSnackbar("Lỗi khi lấy tin tức", "error");
    }
  };
  const fetchCategories = async () => {
    try {
      const res = await CategoryNoticeApi.getAllCategoryNotice();
      setCategories(res.data || []);
    } catch (err) {
      console.error("Lỗi lấy categories:", err);
    }
  };

  useEffect(() => {
    fetchNews();
    fetchCategories();
  }, []);

  const handleOpen = (news?: Notice) => {
    if (news) {
      setEditingId(news.id);
      setFormData({
        title: news.title,
        content: news.content,
        categorynoticeId: news.categoryNoticeId,
        pdfFile: null,
      });
    } else {
      setEditingId(null);
      setFormData({ title: "", content: "", pdfFile: null, categorynoticeId:0});// reset form
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setFormData({ title: "", content: "", pdfFile: null ,  categorynoticeId:0});
    setEditingId(null);
  };

  const showSnackbar = (message: string, severity: "success" | "error") => {
    setSnackbar({ open: true, message, severity });
  };

  const handleSubmit = async () => {
    if (!formData.title || !formData.content || formData.categorynoticeId===0) {
      showSnackbar("Vui lòng điền đầy đủ thông tin", "error");
      return;
    }

    const data = new FormData();
    data.append("title", formData.title);
    data.append("content", formData.content);
     data.append("categorynoticeId", formData.categorynoticeId.toString());
    if (formData.pdfFile) {
      data.append("pdfFile", formData.pdfFile);
    }

    try {
      if (editingId === null) {
        await NoticeApi.createNotice(data);
        showSnackbar("Thêm tin tức thành công", "success");
      } else {
        await NoticeApi.updateNotice(editingId, data);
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
        await NoticeApi.deleteNotice(id);
        fetchNews();
        showSnackbar("Xóa tin tức thành công", "success");
      } catch (err) {
        showSnackbar("Lỗi khi xóa tin tức", "error");
      }
    }
  };

 

const columns: GridColDef[] = [
  { field: "id", headerName: "ID", width: 70 },
  { field: "title", headerName: "Tiêu đề", flex: 1 },
  { field: "content", headerName: "Mô tả", flex: 2 },
  {
    field: "categoryNoticeName",
    headerName: "Danh mục",
    width: 130,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "createdAt",
    headerName: "Ngày tạo",
    width: 180,
    renderCell: (params) =>
      new Date(params.row.createdAt).toLocaleString("vi-VN"),
  },
  {
    field: "updatedAt",
    headerName: "Ngày cập nhật",
    width: 180,
    renderCell: (params) =>
      params.row.updatedAt
        ? new Date(params.row.updatedAt).toLocaleString("vi-VN")
        : "-",
  },

  {
    field: "pdfUrl",
    headerName: "Ảnh",
    width: 120,
    renderCell: (params) => {
      const fileUrl = `https://localhost:7242${params.row.pdfUrl}`;
      const ext = params.row.pdfUrl?.split(".").pop().toLowerCase();

      if (!params.row.pdfUrl) {
        return "Không có file";
      }

      if (["jpg", "jpeg", "png", "gif", "webp"].includes(ext)) {
        // Là ảnh
        return (
          <img
            src={fileUrl}
            alt={params.row.title}
            style={{ width: "60px", height: "40px", objectFit: "cover" }}
          />
        );
      }

      if (ext === "pdf") {
        // Là pdf
        return (
          <a href={fileUrl} target="_blank" rel="noopener noreferrer">
            Xem PDF
          </a>
         
        );
      }
    },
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
      <h2 className="text-2xl font-bold mb-4">Quản lý Thông báo</h2>

      <Button
        variant="contained"
        color="primary"
        onClick={() => handleOpen()}
        sx={{ mb: 2 }}
      >
        Thêm Thông báo
      </Button>

      <div style={{ height: 500, width: "100%" }}>
        <DataGrid
          rows={newsList}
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
          {editingId === null ? "Thêm Thông báo" : "Cập nhật Thông báo"}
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
            required
          />
          <TextField
            label="Mô tả"
            name="content"
            value={formData.content}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, content: e.target.value }))
            }
            fullWidth
            margin="normal"
            multiline
            rows={4}
            required
          />
      
          <TextField
            label="Danh mục tin tức"
            name="categorynoticeId"
            select
            value={formData.categorynoticeId}
            onChange={(e) =>
             setFormData((prev) => ({ ...prev, categorynoticeId: Number(e.target.value) }))
            }
            fullWidth
            margin="normal"
            required
           >
            <MenuItem value={0}>-- Chọn danh mục --</MenuItem>
              {categories.map((c) => (
                <MenuItem key={c.id} value={c.id}>
                  {c.title}
                </MenuItem>
              ))}
            </TextField>
          
          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                pdfFile: e.target.files?.[0] || null,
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

export default NoticeAdmin;
