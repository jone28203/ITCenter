import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
 
  TextField,
  Typography,
} from "@mui/material";
import { DataGrid,type GridColDef } from "@mui/x-data-grid";
import { Edit, Delete } from "@mui/icons-material";
import { ApplyApi } from "../api/axios";
import type { Apply } from "../models/Apply";

const ApplyAdmin: React.FC = () => {
  const [menus, setMenus] = useState<Apply[]>([]);
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({ 
    fullName: "",
    email: "",
    phone: "",
    note: "",
    cvFile: null as File | null,
    
});
  const [editingId, setEditingId] = useState<number | null>(null);

  const fetchMenus = async () => {
    try {
      const res = await ApplyApi.getAllApplies();
      setMenus(res.data);
    } catch (error) {
      console.error("Lỗi khi lấy menu:", error);
    }
  };

  useEffect(() => {
    fetchMenus();
  }, []);



  const handleSubmit = async () => {
    const data = new FormData();
    data.append("fullName", formData.fullName);
    data.append("email", formData.email);
    data.append("phone", formData.phone);
    data.append("note", formData.note);
    if (formData.cvFile) {
      data.append("cvFile", formData.cvFile);
    }
    try {
      if (editingId === null) {
        await ApplyApi.createApply(data);
      } else {
        
        await ApplyApi.updateApply(editingId, data);
      }
      handleClose();
      fetchMenus();
    } catch (error) {
      console.error("Lỗi khi lưu menu:", error);
    }
  };

  const resetForm = () => {
    setFormData({ 
      fullName: "",
      email: "",
      phone: "",
      note: "",
      cvFile: null,

     });
    setEditingId(null);
  };

  

  const handleOpenEdit = (menu: Apply) => {
    setEditingId(menu.id);
    setFormData({ 
       fullName: menu.fullName,
        phone: menu.phone,
        email: menu.email,
        note: menu.note,
        cvFile: null,
         });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    resetForm();
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa yêu cầu này?")) {
      try {
        await ApplyApi.deleteApply(id);
        fetchMenus();
      } catch (error) {
        console.error("Lỗi khi xóa yêu cầu:", error);
      }
    }
  };

  const columns: GridColDef[] = [
    {
      field: "id",
      headerName: "ID",
      width: 100,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "fullName",
      headerName: "Họ và tên",
      flex: 1,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "phone",
      headerName: "Số điện thoại",
      width: 140,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "email",
      headerName: "Email",
      width: 140,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "note",
      headerName: "Ghi chú",
      width: 140,
      headerAlign: "center",
      align: "center",
      flex: 1,
    },
    {
      field: "cvUrl",
      headerName: "CV",
      width: 120,
      renderCell: (params) => {
        const fileUrl = `https://localhost:7242${params.row.cvUrl}`;
        const ext = params.row.cvUrl?.split(".").pop().toLowerCase();

        if (!params.row.cvUrl) {
          return "Không có file";
        }

        if (["jpg", "jpeg", "png", "gif", "webp"].includes(ext)) {
         
          return (
            <img
              src={fileUrl}
              alt={params.row.title}
              style={{ width: "60px", height: "40px", objectFit: "cover" }}
            />
          );
        }

        if (ext === "pdf") {
         
          return (
            <a href={fileUrl} target="_blank" rel="noopener noreferrer">
              Xem PDF
            </a>
          
          );
        }
      },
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
      field: "actions",
      headerName: "Hành động",
      width: 220,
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
            onClick={() => handleOpenEdit(params.row)}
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
    <Box p={4}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Quản lý Danh Sách Ứng Tuyển
      </Typography>

      

      <Box sx={{ height: 600, width: "100%" }}>
        <DataGrid
          rows={menus}
          columns={columns}
          pageSizeOptions={[5, 10]}
          initialState={{
            pagination: { paginationModel: { pageSize: 5, page: 0 } },
          }}
          disableRowSelectionOnClick
          
        />
      </Box>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>{editingId === null ? "Thêm Menu" : "Cập nhật Menu"}</DialogTitle>
        <DialogContent dividers>
          <TextField
            margin="dense"
            label="Trạng thái"
            name="fullName"
            fullWidth
            value={formData.fullName}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, fullName: e.target.value }))
            }
            required
           />
          <TextField
            margin="dense"
            label="Email"
            name="email"
            fullWidth
            value={formData.email}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, email: e.target.value }))
            }
            required
           />
          <TextField
            margin="dense"
            label="Số điện thoại"
            name="phone"
            fullWidth
            value={formData.phone}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, phone: e.target.value }))
            }
            required
           />
          <TextField
            margin="dense"
            label="Ghi chú"
            name="note"
            fullWidth
            value={formData.note}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, note: e.target.value }))
            }
            required
            />
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                cvFile: e.target.files ? e.target.files[0] : null,
              }))
            }
            style={{ marginTop: "16px" }}
          />
        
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
    </Box>
  );
};

export default ApplyAdmin;
