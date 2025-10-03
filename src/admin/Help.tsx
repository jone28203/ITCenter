import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";
import { DataGrid,type GridColDef } from "@mui/x-data-grid";
import { Edit, Delete } from "@mui/icons-material";
import { HelpApi } from "../api/axios";
import type { Help } from "../models/Help";

const HelpAdmin: React.FC = () => {
  const [menus, setMenus] = useState<Help[]>([]);
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({ 
 
    status: ""

});
  const [editingId, setEditingId] = useState<number | null>(null);

  const fetchMenus = async () => {
    try {
      const res = await HelpApi.getAllHelps();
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
    data.append("status", formData.status);
    
    try {
      if (editingId === null) {
        await HelpApi.createHelp(data);
      } else {
        
        await HelpApi.updateHelp(editingId, data);
      }
      handleClose();
      fetchMenus();
    } catch (error) {
      console.error("Lỗi khi lưu menu:", error);
    }
  };

  const resetForm = () => {
    setFormData({ 
    status: "",
     });
    setEditingId(null);
  };

  

  const handleOpenEdit = (menu: Help) => {
    setEditingId(menu.id);
    setFormData({ 
       status: menu.name,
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
        await HelpApi.deleteHelp(id);
        fetchMenus();
      } catch (error) {
        console.error("Lỗi khi xóa yêu cầu:", error);
      }
    }
  };

  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 100, headerAlign: "center", align: "center" },
    { field: "name", headerName: "Tiêu đề", flex: 1, headerAlign: "center", align: "center" },
    { field: "phone", headerName: "Số điện thoại", width: 140, headerAlign: "center", align: "center" },
     { field: "email", headerName: "Email", width: 140, headerAlign: "center", align: "center" },
      { field: "message", headerName: "Nội dung yêu cầu", width: 140, headerAlign: "center", align: "center" },
      { field: "status", headerName: "Trạng Thái", width: 140, headerAlign: "center", align: "center",
         renderCell: (params) => {
      // lấy giá trị trạng thái
      const value = params.value;

      let color = "";
      let bg = "";

      switch (value) {
        case "Chưa xử lý":
          color = "#856404";
          bg = "#fff3cd"; // vàng nhạt
          break;
        case "Đang xử lý":
          color = "#0c5460";
          bg = "#d1ecf1"; // xanh dương nhạt
          break;
        case "Đã hoàn thành":
          color = "#155724";
          bg = "#d4edda"; // xanh lá nhạt
          break;
        default:
          color = "#6c757d";
          bg = "#e2e3e5"; // xám nhạt
      }
      
      return (
        <div style={{ 
          backgroundColor: bg,
          color: color,
         
          borderRadius: '32px',
          width: '100%',
          height: '50px',
          textAlign: 'center'
        }}>
          {value}
        </div>
      );
         }
        
       },
       {
    field: "createdAt",
    headerName: "Ngày tạo",
    width: 180,
     renderCell: (params) =>new Date(params.row.createdAt).toLocaleString('vi-VN'),
  },
  {
    field: "updatedAt",
    headerName: "Ngày cập nhật",
    width: 180,
    renderCell: (params) =>
      params.row.updatedAt
        ? new Date(params.row.updatedAt).toLocaleString('vi-VN')
        : '-',
  },
    {
      field: "actions",
      headerName: "Hành động",
      width: 220,
      headerAlign: "center",
      align: "center",
      sortable: false,
      filterable: false,
      renderCell: (params: any) => (
            <Box display="flex" alignItems="center" justifyContent="center" gap={1}>
              <IconButton size="small" color="primary" onClick={() => handleOpenEdit(params.row)}>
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
    <Box p={4}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Quản lý Yêu cầu Hỗ trợ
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
          sx={{
            "& .MuiDataGrid-cell": {
              display: "flex",
              alignItems: "center", // ensure vertical centering for cells
            },
            "& .MuiDataGrid-columnHeaderTitle": {
              whiteSpace: "normal",
              lineHeight: "1.2",
            },
          }}
        />
      </Box>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>{editingId === null ? "Thêm Menu" : "Cập nhật Menu"}</DialogTitle>
        <DialogContent dividers>
          <TextField
            margin="dense"
            label="Trạng thái"
            name="status"
            fullWidth
            select
            value={formData.status}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, status: e.target.value }))
            }
            required
            >
            <MenuItem value="Chưa xử lý">Chưa xử lý</MenuItem>
            <MenuItem value="Đang xử lý">Đang xử lý</MenuItem>
            <MenuItem value="Đã hoàn thành">Đã hoàn thành</MenuItem>
          </TextField>
        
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

export default HelpAdmin;
