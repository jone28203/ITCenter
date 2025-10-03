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
import type { News } from "../models/News";
import { NewsApi } from "../api/axios";
import { CategoryNewsApi } from "../api/axios";
import type { CategoryNews } from "../models/CategoryNews";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
const NewsAdmin: React.FC = () => {
  const [newsList, setNewsList] = useState<News[]>([]);
  const [categories, setCategories] = useState<CategoryNews[]>([]);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    createdBy: "",
    CategoryNewsId: 0,
    content: "",
    imageFile: null as File | null,
  });

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });

  const fetchNews = async () => {
    try {
      const res = await NewsApi.getAllNews();
      setNewsList(res.data);
    } catch (err) {
      showSnackbar("Lỗi khi lấy tin tức", "error");
    }
  };
  const fetchCategories = async () => {
    try {
      const res = await CategoryNewsApi.getAllCategoryNews();
      setCategories(res.data || []);
    } catch (err) {
     
      showSnackbar("Lỗi khi lấy danh mục tin tức", "error");
    }
  };

  useEffect(() => {
    fetchNews();
    fetchCategories();
  }, []);

  const handleOpen = (news?: News) => {
    if (news) {
      setEditingId(news.id);
      setFormData({
        title: news.title,
        description: news.description,
        createdBy: news.createdBy,
        CategoryNewsId: news.categoryNewsId,
        imageFile: null,
        content: news.content || "",
      });
    } else {
      setEditingId(null);
      setFormData({
        title: "",
        description: "",
        imageFile: null,
        createdBy: "",
        CategoryNewsId: 0,
        content: "",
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
      title: "",
      description: "",
      imageFile: null,
      createdBy: "",
      CategoryNewsId: 0,
      content: "",
    });
    setEditingId(null);
  };

  const showSnackbar = (message: string, severity: "success" | "error") => {
    setSnackbar({ open: true, message, severity });
  };

  const handleSubmit = async () => {
    if (!formData.title || !formData.description) {
      showSnackbar("Vui lòng điền đầy đủ thông tin", "error");
      return;
    }
const role=localStorage.getItem("role");
    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("createdBy", role|| "");
    data.append("CategoryNewsId", formData.CategoryNewsId.toString());
    data.append("content", formData.content);
    if (formData.imageFile) {
      data.append("imageFile", formData.imageFile);
    }

    try {
      if (editingId === null) {
        await NewsApi.createNews(data);
        showSnackbar("Thêm tin tức thành công", "success");
      } else {
        await NewsApi.updateNews(editingId, data);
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
        await NewsApi.deleteNews(id);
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
    { field: "description", headerName: "Mô tả", flex: 2 },
      { field: "content", headerName: "Nội dung", flex: 2 ,
         renderCell: (params: any) => (
    <div
      style={{
         // Cho phép xuống dòng
        wordWrap: "break-word", // Bẻ dòng khi dài
        lineHeight: "1.5",
      }}
      dangerouslySetInnerHTML={{ __html: params.value }}
    />
  ),
      },
    {
      field: "categoryName",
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
      field: "createdBy",
      headerName: "Người tạo",
      width: 130,
      headerAlign: "center",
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
      <h2 className="text-2xl font-bold mb-4">Quản lý Tin tức</h2>

      <Button
        variant="contained"
        color="primary"
        onClick={() => handleOpen()}
        sx={{ mb: 2 }}
      >
        Thêm Tin tức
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
            name="description"
            value={formData.description}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, description: e.target.value }))
            }
            fullWidth
            margin="normal"
            multiline
            rows={4}
            required
          />
         
          <TextField
            label="Danh mục tin tức"
            name="CategoryNewsId"
            select
            value={formData.CategoryNewsId}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                CategoryNewsId: Number(e.target.value),
              }))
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

 <div
  className="prose max-w-none [&_ul]:pl-8 [&_ol]:pl-8 [&_li]:mb-2"
>
  <label htmlFor="">Nội dung</label>
  <CKEditor
    editor={ClassicEditor as any}
    data={formData.content}
    onChange={(event, editor) => {
      const data = editor.getData();
      setFormData((prev) => ({ ...prev, content: data }));
    }}
  />
</div>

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

export default NewsAdmin;
