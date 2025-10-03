import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Snackbar,
  TextField,
} from "@mui/material";
import { DataGrid,type GridColDef } from "@mui/x-data-grid";
import { BannerApi } from "../api/axios";
import type { Banner } from "../models/Banner";
import { Delete, Edit } from "@mui/icons-material";

const BannerAdmin: React.FC = () => {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    subTitle: "",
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
  // Lấy danh sách
  const fetchBanners = async () => {
    try {
      const res = await BannerApi.getAllBanners();
      setBanners(res.data);
    } catch (err) {
      showSnackbar("Lỗi khi lấy danh sách banner", "error");
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  // Xử lý input
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFormData((prev) => ({ ...prev, imageFile: e.target.files![0] }));
    }
  };

  // Thêm / Sửa
  const handleSubmit = async () => {
    const data = new FormData();
    data.append("title", formData.title);
    data.append("subTitle", formData.subTitle);
    if (formData.imageFile) {
      data.append("imageFile", formData.imageFile);
    }

    try {
      if (editingId === null) {
        await BannerApi.createBanner(data);
        showSnackbar("Thêm banner thành công", "success");
      } else {
        data.append("id", editingId.toString());
        await BannerApi.updateBanner(editingId, data);
        showSnackbar("Cập nhật banner thành công", "success");
      }
      handleCloseDialog();
      fetchBanners();
    } catch (err) {
      showSnackbar("Lỗi khi lưu banner", "error");
    }
  };

  // Xóa
  const handleDelete = async (id: number) => {
    if (window.confirm("Xóa banner này?")) {
      try {
        await BannerApi.deleteBanner(id);
        showSnackbar("Xóa banner thành công", "success");
        fetchBanners();
      } catch (err) {
       showSnackbar("Lỗi khi xóa banner", "error");
      }
    }
  };

  // Mở dialog thêm/sửa
  const handleOpenDialog = (banner?: Banner) => {
    if (banner) {
      setEditingId(banner.id);
      setFormData({ title: banner.title, subTitle: banner.subTitle, imageFile: null });
    } else {
      setEditingId(null);
      setFormData({ title: "", subTitle: "", imageFile: null });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingId(null);
    setFormData({ title: "", subTitle: "", imageFile: null });
  };

  // Định nghĩa cột DataGrid
  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 80 , headerAlign: "center", align: "center" },
    { field: "title", headerName: "Tiêu đề", flex: 1, headerAlign: "center", align: "center" },
    { field: "subTitle", headerName: "Phụ đề", flex: 1, headerAlign: "center", align: "center" },
    {
      field: "imageUrl",
      headerName: "Ảnh / File",
      width: 150,
      headerAlign: "center",
      align: "center",
      renderCell: (params) => {
        const fileUrl = `https://localhost:7242${params.row.imageUrl}`;
        const ext = params.row.imageUrl?.split(".").pop().toLowerCase();

        if (!params.row.imageUrl) {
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
            // Hoặc dùng icon:
            // <PictureAsPdfIcon color="error" />
          );
        }

        // Nếu là loại file khác
        return (
          <a href={fileUrl} target="_blank" rel="noopener noreferrer">
            Tải file
          </a>
        );
      },
    },

    {
      field: "actions",
      headerName: "Hành động",
      width: 180,
      type: "actions",
      sortable: false,
      filterable: false,
        renderCell: (params: any) => (
            <Box display="flex" alignItems="center" justifyContent="center" gap={1}>
              <IconButton size="small" color="primary" onClick={() => handleOpenDialog(params.row)}>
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
    <div style={{ padding: 20 }}>
      <h2 className="text-2xl font-bold mb-4">Quản lý Banner</h2>
      <Button
        variant="contained"
        color="primary"
        onClick={() => handleOpenDialog()}
        sx={{ mb: 2 }}
      >
        Thêm Banner
      </Button>

      {/* Bảng DataGrid */}
      <div style={{ height: 500, width: "100%" }}>
        <DataGrid rows={banners} columns={columns} pageSizeOptions={[5, 10]}   initialState={{
            pagination: { paginationModel: { pageSize: 5, page: 0 } }
            ,
          }}
          disableRowSelectionOnClick/>
      </div>

      {/* Dialog thêm/sửa */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>{editingId ? "Cập nhật Banner" : "Thêm Banner"}</DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          <TextField
            fullWidth
            label="Tiêu đề"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            margin="dense"
          />
          <TextField
            fullWidth
            label="Phụ đề"
            name="subTitle"
            value={formData.subTitle}
            onChange={handleInputChange}
            margin="dense"
          />
          <input
            type="file"
            accept="video/*,image/*"
            onChange={handleFileChange}
            style={{ marginTop: "16px" }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} color="secondary">
            Hủy
          </Button>
          <Button onClick={handleSubmit} variant="contained" color="primary">
            {editingId ? "Cập nhật" : "Thêm"}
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
    </div>
  );
};

export default BannerAdmin;
