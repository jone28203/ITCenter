// src/pages/admin/TeamAdmin.tsx
import React, { useEffect, useState } from "react";
import {
  DataGrid,
  type GridColDef,
 
} from "@mui/x-data-grid";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  IconButton,
  Box,
  Typography,
  Snackbar,
  Alert,
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import { TeamApi } from "../api/axios";
import type { Team } from "../models/Team";

const TeamAdmin: React.FC = () => {
  const [teams, setTeams] = useState<Team[]>([]);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    position: "",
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
  // fetch data
  const fetchTeams = async () => {
    try {
      const res = await TeamApi.getAllTeams();
      setTeams(res.data || []);
    } catch (err) {
      
      showSnackbar("Lỗi khi lấy danh sách đội ngũ", "error");
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  // open dialog
  const handleOpen = (team?: Team) => {
    if (team) {
      setEditingId(team.id);
      setFormData({
        name: team.name,
        position: team.position,
        imageFile: null,
      });
    } else {
      setEditingId(null);
      setFormData({ name: "", position: "", imageFile: null });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingId(null);
    setFormData({ name: "", position: "", imageFile: null });
  };

  // input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFormData((prev) => ({ ...prev, imageFile: e.target.files![0] }));
    }
  };

  // submit add/update
  const handleSubmit = async () => {
    const data = new FormData();
    data.append("name", formData.name);
    data.append("position", formData.position);
    if (formData.imageFile) {
      data.append("imageFile", formData.imageFile);
    }

    try {
      if (editingId === null) {
        await TeamApi.createTeam(data);
        showSnackbar("Thêm đội ngũ thành công", "success");
      } else {
        data.append("id", editingId.toString());
        await TeamApi.updateTeam(editingId, data);
        showSnackbar("Cập nhật đội ngũ thành công", "success");
      }
      await fetchTeams();
      handleClose();
    } catch (err) {
     showSnackbar("Lỗi khi lưu đội ngũ", "error");
    }
  };

  // delete
  const handleDelete = async (id: number) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa?")) return;
    try {
      await TeamApi.deleteTeam(id);
      showSnackbar("Xóa đội ngũ thành công", "success");
      await fetchTeams();
    } catch (err) {
     showSnackbar("Lỗi khi xóa đội ngũ", "error");
    }
  };

  // DataGrid columns
  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 80 },
    { field: "name", headerName: "Tên", flex: 1, headerAlign: "center", align: "center" },
    { field: "position", headerName: "Vai trò", flex: 2, headerAlign: "center", align: "center" },
    {
      field: "imageUrl",
      headerName: "Ảnh",
      width: 120,
      headerAlign: "center",
      align: "center",
      renderCell: (params: any) =>
        params.row.imageUrl ? (
          <img
            src={`https://localhost:7242${params.row.imageUrl}`}
            alt={params.row.name}
            style={{ height: 50, width: 50, objectFit: "cover", borderRadius: "50%" }}
          />
        ) : (
          <Typography variant="body2" color="text.secondary">N/A</Typography>
        ),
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
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Quản lý Đội Ngũ
      </Typography>

      <Button variant="contained" color="primary" sx={{ mb: 2 }} onClick={() => handleOpen()}>
        Thêm thành viên
      </Button>

      <div style={{ width: "100%" }}>
        <DataGrid
          rows={teams}
          columns={columns}
          
          pageSizeOptions={[5, 10, 20]}
           initialState={{
            pagination: { paginationModel: { pageSize: 5, page: 0 } },
          }}
          disableRowSelectionOnClick
        />
      </div>

      {/* Dialog Thêm / Sửa */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>{editingId === null ? "Thêm Thành viên" : "Cập nhật Thành viên"}</DialogTitle>
        <DialogContent dividers>
          <Box component="form" sx={{ display: "grid", gap: 2, mt: 1 }}>
            <TextField
              label="Tên"
              name="name"
              value={formData.name}
              onChange={handleChange}
              fullWidth
              required
            />
            <TextField
              label="Vai trò"
              name="position"
              value={formData.position}
              onChange={handleChange}
              fullWidth
              multiline
              rows={2}
              required
            />
            <input type="file" accept="image/*" onChange={handleFileChange} />
          </Box>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose} color="inherit">Hủy</Button>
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

export default TeamAdmin;
