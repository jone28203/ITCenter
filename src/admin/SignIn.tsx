import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../api/axios';
import { GoogleLogin } from '@react-oauth/google';
import { Alert, Snackbar } from '@mui/material';
const SignIn: React.FC = () => {
  const navigate = useNavigate();


   const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });
  
  const showSnackbar = (message: string, severity: "success" | "error") => {
    setSnackbar({ open: true, message, severity });
  };
const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data=new FormData();
    data.append("email",(document.getElementById("email") as HTMLInputElement).value);
    data.append("password",(document.getElementById("password") as HTMLInputElement).value);
   const rep= await authApi.login(data);
     localStorage.setItem("token", rep.data.token);
    localStorage.setItem("role", rep.data.role);
    localStorage.setItem("fullName", rep.data.fullName);
    showSnackbar("Đăng Nhập Thành Công","success");
    setTimeout(() => {
    if(rep.data.role=="Admin"){
      navigate('/admin');
    } else {
      navigate('/');
    }
  }, 500); 
   
  }
  const onGoogleSuccess = async (credentialResponse: any) => {
      try {
        // credential chính là id_token do Google trả về
        const token = credentialResponse.credential;
  
        // Gửi lên API backend
        const res = await authApi.loginGoogle({ token }); 
        // backend trả về JWT của bạn
  
        // Lưu token vào localStorage/sessionStorage
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('role', res.data.role);
        localStorage.setItem('fullName', res.data.fullName);
       const data=res.data;

        
    if(data.role=="Admin"){
    navigate('/admin');
    }else{
    navigate('/');
    }
    showSnackbar("Đăng Nhập Thành Công","success");
      } catch (err) {
        console.error(err);
        alert('Đăng nhập Google thất bại');
      }
    };
      const onGoogleError = () => {
    showSnackbar("Đăng Nhập Thất Bại","error");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full transform hover:shadow-2xl transition-shadow duration-300">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Đăng Nhập</h2>
        <form className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
              placeholder="Nhập email của bạn"
              required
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
              required
            />
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center">
              <input type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
              <span className="ml-2 text-gray-600">Nhớ mật khẩu</span>
            </label>
            <a href="#" className="text-blue-600 hover:text-blue-800">Quên mật khẩu?</a>
          </div>
          <button
            type="submit"
            onClick={handleSubmit}
            className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300 shadow-md hover:shadow-lg"
          >
            Đăng Nhập
          </button>
        </form>
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Chưa có tài khoản?{' '}
            <button
              onClick={() => navigate('/signup')}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Đăng ký ngay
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

export default SignIn;