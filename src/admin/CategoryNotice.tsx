import { useEffect, useState } from "react";
import {
  DataGrid,
  type GridColDef,
} from "@mui/x-data-grid";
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
import { Edit, Delete } from "@mui/icons-material";
import { CategoryNoticeApi } from "../api/axios";
import type { CategoryNotice } from "../models/CategoryNotice";

const CategoryNoticeAdmin: React.FC = () => {
  const [categories, setCategories] = useState<CategoryNotice[]>([]);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ title: "" });
  const [snackbar, setSnackbar] = useState({
      open: false,
      message: "",
      severity: "success" as "success" | "error",
    });
    
    const showSnackbar = (message: string, severity: "success" | "error") => {
      setSnackbar({ open: true, message, severity });
    };
  const fetchCategories = async () => {
    try {
      const res = await CategoryNoticeApi.getAllCategoryNotice();
      setCategories(res.data);
    } catch (err) {
      showSnackbar("Lỗi khi lấy danh sách danh mục", "error");
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleOpen = (category?: CategoryNotice) => {
    if (category) {
      setEditingId(category.id);
      setFormData({ title: category.title });
    } else {
      setEditingId(null);
      setFormData({ title: "" });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingId(null);
    setFormData({ title: "" });
  };

  const handleSubmit = async () => {
    const data = new FormData();
    data.append("title", formData.title);

    try {
      if (editingId === null) {
        await CategoryNoticeApi.createCategoryNotice(data);
         showSnackbar("Thêm category thành công", "success");
      } else {
        await CategoryNoticeApi.updateCategoryNotice(editingId, data);
        showSnackbar("Cập nhật category thành công", "success");
      }
      fetchCategories();
      handleClose();
    } catch (err) {
      showSnackbar("Lỗi khi lưu category", "error");
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa danh mục này?")) {
      try {
        await CategoryNoticeApi.deleteCategoryNotice(id);
         showSnackbar("Xóa category thành công", "success");
        fetchCategories();
      } catch (err) {
         showSnackbar("Lỗi khi xóa category", "error");
      }
    }
  };

  // Định nghĩa cột cho DataGrid
  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "title", headerName: "Tên danh mục", flex: 1 ,headerAlign: "center", align: "center"},
    {
      field: "actions",
      headerName: "Hành động",
      width: 150,
      type: "actions",
      renderCell: (params: any) => (
        <Box display="flex" alignItems="center" justifyContent="center" gap={1}>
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
      <h2 className="text-2xl font-bold mb-4">Quản lý Danh mục Tin Tức </h2>

      <Button
        variant="contained"
        color="primary"
        onClick={() => handleOpen()}
        sx={{ mb: 2 }}
      >
        Thêm Danh mục
      </Button>

      <div style={{ height: 500, width: "100%" }}>
        <DataGrid
          rows={categories}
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
          {editingId === null ? "Thêm Danh mục" : "Cập nhật Danh mục"}
        </DialogTitle>
        <DialogContent dividers>
          <TextField
            label="Tên danh mục"
            name="title"
            value={formData.title}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, title: e.target.value }))
            }
            fullWidth
            margin="normal"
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

export default CategoryNoticeAdmin;
