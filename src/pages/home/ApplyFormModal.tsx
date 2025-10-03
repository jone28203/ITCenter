import React, { useState } from "react";
import { ApplyApi } from "../../api/axios";
interface ApplyFormModalProps {
  jobTitle: string;
  onClose: () => void;
 
}

const ApplyFormModal: React.FC<ApplyFormModalProps> = ({
  jobTitle,
  onClose,
 
}) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    cvFile: null as File | null,
    note: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, cvFile: e.target.files[0] });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData();
    data.append("fullName", formData.fullName);
    data.append("email", formData.email);
    data.append("phone", formData.phone);
    data.append("note", formData.note);
    if (formData.cvFile) {
      data.append("cvFile", formData.cvFile);
    }
    await ApplyApi.createApply(data);
    alert("Cảm ơn bạn đã ứng tuyển. Chúng tôi sẽ liên hệ sớm!");

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-8 relative">
        <button
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
          onClick={onClose}
        >
          ✕
        </button>
        <h2 className="text-2xl font-bold text-blue-700 mb-4">
          Ứng tuyển vị trí: {jobTitle}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
              Họ và tên <span className="text-red-500">*</span>
            </label>
          <input
            type="text"
            name="fullName"
            placeholder="Họ và tên  "
            className="w-full border rounded-lg px-4 py-2"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
          <label className="block text-sm font-medium text-gray-700 mb-1">
             Email <span className="text-red-500">*</span>
            </label>
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full border rounded-lg px-4 py-2"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <label className="block text-sm font-medium text-gray-700 mb-1">
             Số điện thoại <span className="text-red-500">*</span>
            </label>
          <input
            type="tel"
            name="phone"
            placeholder="Số điện thoại"
            className="w-full border rounded-lg px-4 py-2"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          
          <input
            type="file"
            name="cvFile"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            className="w-full border rounded-lg px-4 py-2"
          />
          <textarea
            name="note"
            placeholder="Ghi chú thêm (không bắt buộc)"
            className="w-full border rounded-lg px-4 py-2"
            rows={3}
            value={formData.note}
            onChange={handleChange}
          ></textarea>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-cyan-400 text-white rounded-lg px-6 py-3 font-semibold shadow hover:from-blue-600 hover:to-cyan-500 transition-all"
          >
            Gửi ứng tuyển
          </button>
        </form>
      </div>
    </div>
  );
};

export default ApplyFormModal;
