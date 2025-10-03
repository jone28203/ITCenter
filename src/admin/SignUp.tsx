import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google'; // Giả sử đã cài đặt @react-oauth/google
import { authApi } from '../api/axios';
import { Alert, Snackbar } from '@mui/material';
const SignUp: React.FC = () => {
  const navigate = useNavigate();
 const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });
  
  const showSnackbar = (message: string, severity: "success" | "error") => {
    setSnackbar({ open: true, message, severity });
  };
const onGoogleSuccess = async (credentialResponse: any) => {
    try {
      // credential chính là id_token do Google trả về
      const token = credentialResponse.credential;

      // Gửi lên API backend
      const res = await authApi.loginGoogle({ token }); 
      // backend trả về JWT của bạn

      // Lưu token vào localStorage/sessionStorage
      localStorage.setItem('token', res.data.token);

      // điều hướng
      navigate('/');
    } catch (err) {
      console.error(err);
    showSnackbar("Đăng kí thất bại","error");
    }
  };

  const onGoogleError = () => {
      showSnackbar("Đăng nhập google thất bại","error");
  };
  const  handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data=new FormData();
    data.append("fullname",(document.getElementById("name") as HTMLInputElement).value);
    data.append("email",(document.getElementById("email") as HTMLInputElement).value);
    data.append("password",(document.getElementById("password") as HTMLInputElement).value);
    data.append("confirmPassword",(document.getElementById("confirmPassword") as HTMLInputElement).value);

    await authApi.register(data);
       showSnackbar("Đăng kí thành công ,vui lòng đăng nhập lại","success");
    setTimeout(() => {
       navigate('/signin');
    }, 500);
   
  
    
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full transform hover:shadow-2xl transition-shadow duration-300">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Đăng Ký</h2>
        <form className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Họ và tên
            </label>
            <input
              type="text"
              id="name"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
              placeholder="Nhập họ và tên"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
              placeholder="Nhập email của bạn"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              Mật khẩu
            </label>
            <input
              type="password"
              id="password"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
              placeholder="Nhập mật khẩu"
            />
          </div>
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
              Xác nhận mật khẩu
            </label>
            <input
              type="password"
              id="confirmPassword"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
              placeholder="Xác nhận mật khẩu"
            />
          </div>
          <button
            type="submit"
            onClick={handleSubmit}
            className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300 shadow-md hover:shadow-lg"
          >
            Đăng Ký
          </button>
        </form>
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Đã có tài khoản?{' '}
            <button
              onClick={() => navigate('/signin')}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Đăng nhập
            </button>
          </p>
        </div>
        <div className="mt-8 flex items-center justify-center">
          <div className="border-t border-gray-300 flex-grow mr-3"></div>
          <span className="text-sm text-gray-500">Hoặc</span>
          <div className="border-t border-gray-300 flex-grow ml-3"></div>
        </div>
        <div className="mt-4">
          <GoogleLogin
            onSuccess={onGoogleSuccess}
            onError={onGoogleError}
            text="signup_with"
            shape="pill"
            logo_alignment="center"
            
          />
        </div>
      </div>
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

export default SignUp;