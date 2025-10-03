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
import { AboutApi } from "../api/axios";
import type { About } from "../models/About";
import { Delete, Edit } from "@mui/icons-material";

const AboutAdmin: React.FC = () => {
  const [abouts, setAbouts] = useState<About[]>([]);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    title1: "",
    content1: "",
    title2: "",
    content2: "",
    strongPoint: "",
    experience: "",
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
  // Lấy dữ liệu
  const fetchAbouts = async () => {
    try {
      const res = await AboutApi.getAllAbouts();
      setAbouts(res.data);
    } catch (err) {
      showSnackbar("Lỗi khi lấy danh sách about", "error");
    }
  };

  useEffect(() => {
    fetchAbouts();
  }, []);

  // Mở dialog thêm/sửa
  const handleOpen = (about?: About) => {
    if (about) {
      setEditingId(about.id);
      setFormData({
        title: about.title,
        content: about.content,
        title1: about.title1 || "",
        content1: about.content1 || "",
        title2: about.title2 || "",
        content2: about.content2 || "",
        strongPoint: about.strongPoint || "",
        experience: about.experience || "",
        imageFile: null,
      });
    } else {
      setEditingId(null);
      setFormData({ title: "", content: "", imageFile: null, title1: "", content1: "", title2: "", content2: "", strongPoint: "", experience: "" }); // reset form
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingId(null);
    setFormData({ title: "", content: "", imageFile: null , title1: "", content1: "", title2: "", content2: "", strongPoint: "", experience: ""});
  };

  // Submit thêm/sửa
  const handleSubmit = async () => {
    const data = new FormData();
    data.append("title", formData.title);
    data.append("content", formData.content);
    data.append("title1", formData.title1);
    data.append("content1", formData.content1);
    data.append("title2", formData.title2);
    data.append("content2", formData.content2);
    data.append("strongPoint", formData.strongPoint);
    data.append("experience", formData.experience);
    if (formData.imageFile) {
      data.append("imageFile", formData.imageFile);
    }

    try {
      if (editingId === null) {
        await AboutApi.createAbout(data);
        showSnackbar("Thêm about thành công", "success");
      } else {
        await AboutApi.updateAbout(editingId, data);
        showSnackbar("Cập nhật about thành công", "success");
      }
      fetchAbouts();
      handleClose();
    } catch (err) {
      showSnackbar("Lỗi khi lưu about", "error");
    }
  };

  // Xóa
  const handleDelete = async (id: number) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa?")) {
      try {
        await AboutApi.deleteAbout(id);
        showSnackbar("Xóa about thành công", "success");
        fetchAbouts();
      } catch (err) {
        showSnackbar("Lỗi khi xóa about", "error");
      }
    }
  };

  // Cột DataGrid
  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 70 },
    {
      field: "title",
      headerName: "Tiêu đề",
      flex: 1,
    },
    {
      field: "content",
      headerName: "Nội dung",
      flex: 2,
    },
    {
      field: "title1",
      headerName: "Tiêu đề 1",
      flex: 1,

    },
    { field: "content1", headerName: "Nội dung 1", flex: 2 },
    {
      field: "title2",  
      headerName: "Tiêu đề 2",
      flex: 1,
    },
    { field: "content2", headerName: "Nội dung 2", flex: 2 },
    {
      field: "strongPoint",
      headerName: "Điểm mạnh",
      flex: 1,
    },
    { field: "experience", headerName: "Kinh nghiệm", flex: 1 },

    {
      field: "imageUrl",
      headerName: "Ảnh",
      width: 120,
      renderCell: (params) =>
        params.value ? (
          <img
            src={`https://localhost:7242${params.value}`}
            alt="about"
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
      <h2 className="text-2xl font-bold mb-4">Quản lý About</h2>

      <Button
        variant="contained"
        color="primary"
        onClick={() => handleOpen()}
        sx={{ mb: 2 }}
      >
        Thêm About
      </Button>

      <div style={{ height: 500, width: "100%" }}>
        <DataGrid
          rows={abouts}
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
          {editingId === null ? "Thêm About" : "Cập nhật About"}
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
            label="Nội dung"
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
            label="Tiêu đề 1"
            name="title1"
            value={formData.title1}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, title1: e.target.value }))  
            }
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Nội dung 1"
            name="content1"
            value={formData.content1}

            onChange={(e) =>
              setFormData((prev) => ({ ...prev, content1: e.target.value }))
            }
            fullWidth
            margin="normal"
            multiline
            rows={4}
            required
          />
          <TextField
            label="Tiêu đề 2"
            name="title2"
            value={formData.title2}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, title2: e.target.value }))
            }
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Nội dung 2"
            name="content2"
            value={formData.content2}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, content2: e.target.value }))
            }
            fullWidth
            margin="normal"
            multiline
            rows={4}
            required
          />
          <TextField
            label="Điểm mạnh"
            name="strongPoint"
            value={formData.strongPoint}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, strongPoint: e.target.value }))
            }
            fullWidth
            multiline
            rows={5}
            margin="normal"
            required
          />
          <TextField
            label="Kinh nghiệm"
            name="experience"
            value={formData.experience}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, experience: e.target.value }))
            }
            fullWidth
            multiline
            rows={5}
            margin="normal"
            required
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
            required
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

export default AboutAdmin;
