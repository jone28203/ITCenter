import React, { useEffect, useState } from "react";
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
  Typography,
} from "@mui/material";
import { DataGrid,type GridColDef } from "@mui/x-data-grid";
import { Edit, Delete } from "@mui/icons-material";
import { MenuApi } from "../api/axios";
import type { Menu } from "../models/Menu";

const MenuAdmin: React.FC = () => {
  const [menus, setMenus] = useState<Menu[]>([]);
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({ title: "", order: 0 });
  const [editingId, setEditingId] = useState<number | null>(null);

   const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });
  
  const showSnackbar = (message: string, severity: "success" | "error") => {
    setSnackbar({ open: true, message, severity });
  };
  const fetchMenus = async () => {
    try {
      const res = await MenuApi.getAllMenu();
      setMenus(res.data);
    } catch (error) {
      
      showSnackbar("Lỗi khi lấy danh sách menu", "error");
    }
  };

  useEffect(() => {
    fetchMenus();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "order" ? Number(value) : value,
    }));
  };

  const handleSubmit = async () => {
    const data = new FormData();
    data.append("title", formData.title);
    data.append("order", formData.order.toString());

    try {
      if (editingId === null) {
        await MenuApi.createMenu(data);
        showSnackbar("Thêm menu thành công", "success");
      } else {
        data.append("id", editingId.toString());
        await MenuApi.updateMenu(editingId, data);
        showSnackbar("Cập nhật menu thành công", "success");
      }
      handleClose();
      fetchMenus();
    } catch (error) {
     showSnackbar("Lỗi khi lưu menu", "error");
    }
  };

  const resetForm = () => {
    setFormData({ title: "", order: 0 });
    setEditingId(null);
  };

  const handleOpenAdd = () => {
    resetForm();
    setOpen(true);
  };

  const handleOpenEdit = (menu: Menu) => {
    setEditingId(menu.id);
    setFormData({ title: menu.title, order: menu.order });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    resetForm();
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa menu này?")) {
      try {
        await MenuApi.deleteMenu(id);
        showSnackbar("Xóa menu thành công", "success");
        fetchMenus();
      } catch (error) {
        
        showSnackbar("Lỗi khi xóa menu", "error");
      }
    }
  };

  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 100, headerAlign: "center", align: "center" },
    { field: "title", headerName: "Tiêu đề", flex: 1, headerAlign: "center", align: "center" },
    { field: "order", headerName: "Thứ tự", width: 140, headerAlign: "center", align: "center" },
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
        Quản lý Menu
      </Typography>

      <Button variant="contained" color="primary" sx={{ mb: 2 }} onClick={handleOpenAdd}>
        Thêm Menu
      </Button>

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
            label="Tiêu đề"
            name="title"
            fullWidth
            value={formData.title}
            onChange={handleInputChange}
            required
          />
          <TextField
            margin="dense"
            label="Thứ tự"
            name="order"
            type="number"
            fullWidth
            value={formData.order}
            onChange={handleInputChange}
            required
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

export default MenuAdmin;
