const AdminNavbar = () => {

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('fullName');
    window.location.href = '/signin';
  }
  const fullName=localStorage.getItem('fullName');
  return (
    <header className="w-full bg-gray-100 p-4 flex justify-between items-center shadow">
      <h1 className="text-lg font-bold">Admin Dashboard</h1>
      <div className="flex items-center space-x-4">
        <span className="text-gray-600">Xin chào, {fullName}</span>
        <button
          onClick={handleLogout} 
        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
          Đăng xuất
        </button>
      </div>
    </header>
  );
};

export default AdminNavbar;
