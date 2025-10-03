// src/pages/admin/FeedbackAdmin.tsx
import { useEffect, useState } from "react";
import type { Feedback } from "../models/Feedback";
import { FeedbackApi } from "../api/axios";

const FeedbackAdmin: React.FC = () => {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    content: "",
     imageFile: null as File | null,
  });
  const [editingId, setEditingId] = useState<number | null>(null);

  // Lấy danh sách feedback
  const fetchFeedbacks = async () => {
    try {
      const res = await FeedbackApi.getAllFeedbacks();
      setFeedbacks(res.data);
    } catch (err) {
      console.error("Lỗi lấy feedback:", err);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  // Input text
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Input file
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFormData((prev) => ({ ...prev, imageFile: e.target.files![0] }));
    }
  };

  // Submit thêm / sửa
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("role", formData.role);
    data.append("content", formData.content);
    if (formData.imageFile) {
      data.append("imageFile", formData.imageFile);
    }

    try {
      if (editingId === null) {
        await FeedbackApi.createFeedback(data);
      } else {
        data.append("id", editingId.toString());
        await FeedbackApi.updateFeedback(editingId, data);
      }
      resetForm();
      fetchFeedbacks();
    } catch (err) {
      console.error("Lỗi lưu feedback:", err);
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({ name: "", role: "", content: "", imageFile: null });
    setEditingId(null);
  };

  // Xóa
  const handleDelete = async (id: number) => {
    if (window.confirm("Xóa feedback này?")) {
      try {
        await FeedbackApi.deleteFeedback(id);
        fetchFeedbacks();
      } catch (err) {
        console.error("Lỗi xóa feedback:", err);
      }
    }
  };

  // Sửa
  const handleEdit = (fb: Feedback) => {
    setEditingId(fb.id);
    setFormData({
      name: fb.name,
      role: fb.role,
      content: fb.content,
      imageFile: null,
    });
  };

  return (
    <div className="p-6 font-[Arial,sans-serif]">
      <h2 className="text-2xl font-bold mb-6">Quản lý Feedback</h2>

      {/* Form thêm/sửa */}
      <form onSubmit={handleSubmit} className="space-y-4 mb-6">
        <div>
          <label className="block font-medium mb-1">Tên</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="border px-3 py-2 rounded w-full"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Vai trò</label>
          <input
            type="text"
            name="role"
            value={formData.role}
            onChange={handleInputChange}
            className="border px-3 py-2 rounded w-full"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Nội dung</label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleInputChange}
            className="border px-3 py-2 rounded w-full"
            rows={3}
            required
          ></textarea>
        </div>

        <div>
          <label className="block font-medium mb-1">Avatar</label>
          <input
            className="border px-3 py-2 rounded w-full"
            type="file"
            name="imageFile"
            onChange={handleFileChange}
            accept="image/*"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {editingId === null ? "Thêm Feedback" : "Cập nhật Feedback"}
        </button>
        {editingId !== null && (
          <button
            type="button"
            onClick={resetForm}
            className="ml-2 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Hủy
          </button>
        )}
      </form>

      {/* Danh sách feedback */}
      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2">ID</th>
            <th className="border px-4 py-2">Tên</th>
            <th className="border px-4 py-2">Vai trò</th>
            <th className="border px-4 py-2">Nội dung</th>
            <th className="border px-4 py-2">Avatar</th>
            <th className="border px-4 py-2">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {feedbacks.map((fb) => (
            <tr key={fb.id}>
              <td className="border px-4 py-2 text-center">{fb.id}</td>
              <td className="border px-4 py-2">{fb.name}</td>
              <td className="border px-4 py-2">{fb.role}</td>
              <td className="border px-4 py-2">{fb.content}</td>
              <td className="border px-4 py-2 text-center">
                {fb.avatar && (
                  <img
                    src={`https://localhost:7242${fb.avatar}`}
                    alt={fb.name}
                    className="h-12 w-12 rounded-full object-cover mx-auto"
                  />
                )}
              </td>
              <td className="border px-4 py-2 text-center space-x-2">
                <button
                  onClick={() => handleEdit(fb)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                >
                  Sửa
                </button>
                <button
                  onClick={() => handleDelete(fb.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
          {feedbacks.length === 0 && (
            <tr>
              <td colSpan={6} className="text-center py-4 text-gray-500">
                Không có dữ liệu
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default FeedbackAdmin;
