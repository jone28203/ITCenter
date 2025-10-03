// src/pages/admin/ProjectAdmin.tsx
import React, { useEffect, useMemo, useState } from "react";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  IconButton,
  Box,
  Typography,
  Snackbar,
  Alert,
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import { ProjectApi, CategoryApi } from "../api/axios";
import type { Project } from "../models/Project";
import type { CategoryProject } from "../models/CategoryProject";

const ProjectAdmin: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<CategoryProject[]>([]);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    categoryId: 0,
    content: "",
    technologies: "",
    client: "",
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
  // Load data
  const fetchProjects = async () => {
    try {
      const res = await ProjectApi.getAllProjects();
      setProjects(res.data || []);
    } catch (err) {
      showSnackbar("Lỗi khi lấy danh sách dự án", "error");
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await CategoryApi.getAllCategories();
      setCategories(res.data || []);
    } catch (err) {
      showSnackbar("Lỗi khi lấy danh mục dự án", "error");
    }
  };

  useEffect(() => {
    fetchProjects();
    fetchCategories();
  }, []);

  // create lookup map and rows with categoryTitle to avoid valueGetter type issues
  const categoryMap = useMemo(() => {
    const m = new Map<number, string>();
    categories.forEach((c) => m.set(c.id, c.title));
    return m;
  }, [categories]);

  const rows = useMemo(() => {
    return projects.map((p) => ({
      ...p,
      // add categoryTitle so DataGrid can directly render it (no valueGetter needed)
      categoryTitle: categoryMap.get(p.categoryId) ?? "N/A",
    }));
  }, [projects, categoryMap]);

  // open dialog for add / edit
  const handleOpen = (project?: Project) => {
    if (project) {
      setEditingId(project.id);
      setFormData({
        name: project.name,
        description: project.description,
        categoryId: project.categoryId,
        content: project.content || "",
        technologies: project.technologies || "",
        client: project.client || "",
        imageFile: null,
      });
    } else {
      setEditingId(null);
      setFormData({
        name: "",
        description: "",
        categoryId: 0,
        imageFile: null,
        content: "",
        technologies: "",
        client: "",
      }); // reset form
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingId(null);
    setFormData({
      name: "",
      description: "",
      categoryId: 0,
      imageFile: null,
      content: "",
      technologies: "",
      client: "",
    });
  };

  // input handlers
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "categoryId" ? Number(value) : value,
    }));
  };

  const handleSelectCategory = (value: number) => {
    setFormData((prev) => ({ ...prev, categoryId: value }));
  };

  // submit add/update
  const handleSubmit = async () => {
    const data = new FormData();
    data.append("name", formData.name);
    data.append("description", formData.description);
    data.append("categoryId", formData.categoryId.toString());
    data.append("content", formData.content || "");
    data.append("technologies", formData.technologies || "");
    data.append("client", formData.client || "");
    if (formData.imageFile) {
      data.append("imageFile", formData.imageFile);
    }

    try {
      if (editingId === null) {
        await ProjectApi.createProject(data);
        showSnackbar("Thêm project thành công", "success");
      } else {
        data.append("id", editingId.toString());
        await ProjectApi.updateProject(editingId, data);
        showSnackbar("Cập nhật project thành công", "success");
      }
      await fetchProjects();
      handleClose();
    } catch (err) {
     showSnackbar("Lỗi khi lưu project", "error");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa project này?")) return;
    try {
      await ProjectApi.deleteProject(id);
      showSnackbar("Xóa project thành công", "success");
      await fetchProjects();
    } catch (err) {
      showSnackbar("Lỗi khi xóa project", "error");
    }
  };

  // DataGrid columns (reads categoryTitle directly)
  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 80 },
    {
      field: "name",
      headerName: "Tên dự án",
      flex: 1,
      headerAlign: "center",
      align: "left",
    },
    {
      field: "description",
      headerName: "Mô tả",
      flex: 2,
      headerAlign: "center",
      align: "left",
    },
    {
      field: "categoryTitle",
      headerName: "Danh mục",
      flex: 1,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "content",
      headerName: "Nội dung",
      flex: 1,
      headerAlign: "center",
      align: "center",
    },

    {
      field: "client",
      headerName: "Khách hàng",
      flex: 1,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "technologies",
      headerName: "Công nghệ",
      flex: 1,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "imageUrl",
      headerName: "Ảnh",
      width: 200,
      headerAlign: "center",
      align: "center",
      renderCell: (params: any) => {
        const imageUrl = params.value;
        return imageUrl ? (
          <img
            src={`https://localhost:7242${params.row.imageUrl}`}
            alt="Project"
            style={{
              height: 50,
              width: 50,
              objectFit: "cover",
              borderRadius: "4px",
            }}
          />
        ) : (
          <Typography variant="body2" color="textSecondary">
            No Image
          </Typography>
        );
      },
    },

    {
      field: "actions",
      headerName: "Hành động",
      width: 140,
      headerAlign: "center",
      align: "center",
      sortable: false,
      filterable: false,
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
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Quản lý Dự án
      </Typography>

      <Button
        variant="contained"
        color="primary"
        sx={{ mb: 2 }}
        onClick={() => handleOpen()}
      >
        Thêm dự án
      </Button>

      <div style={{ width: "100%" }}>
        <DataGrid
          rows={rows}
          columns={columns}
          autoHeight
          pageSizeOptions={[5, 10, 20]}
          initialState={{
            pagination: { paginationModel: { pageSize: 5, page: 0 } },
          }}
          disableRowSelectionOnClick
          sx={{
            "& .MuiDataGrid-cell": {
              alignItems: "center",
            },
          }}
        />
      </div>

      {/* Dialog Thêm / Sửa */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingId === null ? "Thêm Dự án" : "Cập nhật Dự án"}
        </DialogTitle>
        <DialogContent dividers>
          <Box component="form" sx={{ display: "grid", gap: 2, mt: 1 }}>
            <TextField
              label="Tên dự án"
              name="name"
              value={formData.name}
              onChange={handleChange}
              fullWidth
              required
            />
            <TextField
              label="Mô tả"
              name="description"
              value={formData.description}
              onChange={handleChange}
              fullWidth
              multiline
              rows={3}
              required
            />

            <TextField
              select
              label="Danh mục"
              value={formData.categoryId}
              onChange={(e) =>
                handleSelectCategory(
                  Number((e.target as HTMLInputElement).value)
                )
              }
              fullWidth
              required
            >
              <MenuItem value={0}>-- Chọn danh mục --</MenuItem>
              {categories.map((c) => (
                <MenuItem key={c.id} value={c.id}>
                  {c.title}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              label="Nội dung"
              name="content"
              value={formData.content}
              onChange={handleChange}
              fullWidth
              multiline
              rows={4}
            />
            <TextField
              label="Công nghệ"
              name="technologies"
              value={formData.technologies}
              onChange={handleChange}
              fullWidth
              multiline
              rows={2}
            />
            <TextField
              label="Khách hàng"
              name="client"
              value={formData.client}
              onChange={handleChange}
              fullWidth
            />
            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  imageFile: e.target.files ? e.target.files[0] : null,
                }))
              }
              style={{ marginTop: "16px" }}
            />
          </Box>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose} color="inherit">
            Hủy
          </Button>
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

export default ProjectAdmin;
