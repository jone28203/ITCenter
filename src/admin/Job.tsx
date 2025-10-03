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
import { JobApi } from "../api/axios";
import type { Job } from "../models/Job";

const JobAdmin: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    position: "",
    description: "",
    requirements: "",
    salary: "",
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
  const fetchJobs = async () => {
    try {
      const res = await JobApi.getAllJobs();
      setJobs(res.data);
    } catch (err) {
      showSnackbar("Lỗi khi lấy danh sách công việc", "error");
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleOpen = (job?: Job) => {
    if (job) {
      setEditingId(job.id);
      setFormData({
        position: job.position,
        description: job.description,
        requirements: job.requirements,
        salary: job.salary,
        imageFile: null,
       
      });
    } else {
      setEditingId(null);
      setFormData({
        position: "",
        description: "",
        requirements: "",
        salary: "",
        imageFile: null,
       

      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingId(null);
    setFormData({
      position: "",
      description: "",
      requirements: "",
      salary: "",
      imageFile: null,
      
    });
  };

  const handleSubmit = async () => {
    const data = new FormData();
    data.append("position", formData.position);
    data.append("description", formData.description);
    data.append("requirements", formData.requirements);
    data.append("salary", formData.salary);
    if (formData.imageFile) {
      data.append("imageFile", formData.imageFile);
    }

    try {
      if (editingId === null) {
        await JobApi.createJob(data);
        showSnackbar("Thêm công việc thành công", "success");
      } else {
        await JobApi.updateJob(editingId, data);
        showSnackbar("Cập nhật công việc thành công", "success");
      }
      fetchJobs();
      handleClose();
    } catch (err) {
      showSnackbar("Lỗi khi lưu công việc", "error");
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa công việc này?")) {
      try {
        await JobApi.deleteJob(id);
          showSnackbar("Xóa công việc thành công", "success");
        fetchJobs();
      } catch (err) {
        showSnackbar("Lỗi khi xóa công việc", "error");
      }
    }
  };

  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "position", headerName: "Vị trí", flex: 1 },
    { field: "description", headerName: "Mô tả", flex: 2 },
    { field: "requirements", headerName: "Yêu cầu", flex: 2 },
    { field: "salary", headerName: "Mức lương", width: 120 },
    {
      field: "imageUrl",
      headerName: "Ảnh",
      width: 120,
      renderCell: (params) =>
        params.value ? (
          <img
            src={`https://localhost:7242${params.value}`}
            alt="job"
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
      <h2 className="text-2xl font-bold mb-4">Quản lý Tuyển dụng</h2>

      <Button
        variant="contained"
        color="primary"
        onClick={() => handleOpen()}
        sx={{ mb: 2 }}
      >
        Thêm Công việc
      </Button>

      <div style={{ height: 500, width: "100%" }}>
        <DataGrid
          rows={jobs}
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
          {editingId === null ? "Thêm Công việc" : "Cập nhật Công việc"}
        </DialogTitle>
        <DialogContent dividers>
          <TextField
            label="Vị trí"
            name="position"
            value={formData.position}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, position: e.target.value }))
            }
            fullWidth
            margin="normal"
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
            rows={3}
          />
          <TextField
            label="Yêu cầu"
            name="requirements"
            value={formData.requirements}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, requirements: e.target.value }))
            }
            fullWidth
            margin="normal"
            multiline
            rows={3}
          />
          <TextField
            label="Mức lương"
            name="salary"
            value={formData.salary}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, salary: e.target.value }))
            }
            fullWidth
            margin="normal"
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

export default JobAdmin;