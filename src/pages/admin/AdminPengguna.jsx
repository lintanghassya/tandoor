import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import '../../styles/AdminUser.css';

// Import Assets
import deskImg from '../../assets/Desk_alt.png';
import analysisImg from '../../assets/Line_up.png';
import delivery2Img from '../../assets/package_car (1).png';
import userImg from '../../assets/User.png';
import groupImg from '../../assets/Group_light.png';
import packageImg from '../../assets/package.png';
import deliveryImg from '../../assets/package_car.png';
import timeImg from '../../assets/Time.png';
import searchImg from '../../assets/Search.png';
import editImg from '../../assets/Edit_light (1).png';
import deleteImg from '../../assets/Trash_light.png';

const AdminPengguna = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // STATE DATA USER
  const [userData, setUserData] = useState([
    { id: 1, nama: 'John Smith', email: 'john.smith@email.com', lahan: 'Green Valley Farm', subLahan: 'Crop Farm', luas: '250 acres', joinDate: 'February 15, 2026', rental: 5},
    { id: 2, nama: 'Sarah Johnson', email: 'sarah.j@email.com', lahan: 'Sunny Acres', subLahan: 'Mixed Farm', luas: '180 acres', joinDate: 'January 20, 2026', rental: 3},
    { id: 3, nama: 'Mike Davis', email: 'mike.d@email.com', lahan: 'Riverside Farm', subLahan: 'Dairy Farm', luas: '320 acres', joinDate: 'February 1, 2026', rental: 8},
  ]);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // FUNGSI HAPUS (DELETE)
  const handleDelete = (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus pengguna ini?")) {
      setUserData(userData.filter(user => user.id !== id));
    }
  };

  // FUNGSI UPDATE (SAVE EDIT)
  const handleSaveEdit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    const updatedUser = {
      ...selectedUser,
      nama: formData.get("nama"),
      email: formData.get("email"),
      lahan: formData.get("lahan"),
      subLahan: formData.get("subLahan"),
      luas: formData.get("luas"),
    };

    setUserData(userData.map(u => u.id === selectedUser.id ? updatedUser : u));
    setIsEditModalOpen(false);
  };

  return (
    <div className="admin-container">
      <nav className="navbar">
        <div className="nav-container">
          <div className="brand-logo">tandoor</div>
          <div className="user-profile">Admin</div>
        </div>
      </nav>

      <main className="admin-content">
        <header className="page-header">
          <h1>Dashboard Admin</h1>
          <p>Kelola operasional platform dan permintaan pengguna</p>
        </header>

        <section className="stats-container">
          <div className="stat-card">
            <div className="stat-info"><span>Total Penyewaan</span><h2>20</h2></div>
            <img src={packageImg} alt="Package" className="custom-icon" />
          </div>
          <div className="stat-card">
            <div className="stat-info"><span>Pengguna Aktif</span><h2>{userData.length}</h2></div>
            <img src={groupImg} alt="Group" className="custom-icon" />
          </div>
          <div className="stat-card">
            <div className="stat-info"><span>Permintaan Tertunda</span><h2>2</h2></div>
            <img src={timeImg} alt="Time" className="custom-icon" />
          </div>
          <div className="stat-card">
            <div className="stat-info"><span>Peralatan</span><h2>3</h2></div>
            <img src={deliveryImg} alt="Delivery" className="custom-icon" />
          </div>
        </section>

        <div className="tab-navigation">
          <button 
            className={`tab-btn ${location.pathname === '/admin-dashboard' || location.pathname === '/' ? 'active' : ''}`} 
            onClick={() => navigate('/admin-dashboard')}> 
            Permintaan Sewa <img src={deskImg} alt="Desk" style={{ width: '16px', height: '16px', marginLeft: '5px' }} className="tab-icon-small" />
          </button>
          <button 
            className={`tab-btn ${location.pathname === '/admin-pengguna' ? 'active' : ''}`} 
            onClick={() => navigate('/admin-pengguna')}> 
            Pengguna <img src={userImg} alt="User" style={{ width: '16px', height: '16px', marginLeft: '5px' }} className="tab-icon-small" />
          </button>
          <button 
            className={`tab-btn ${location.pathname === '/admin-peralatan' ? 'active' : ''}`} 
            onClick={() => navigate('/admin-peralatan')}> 
            Peralatan <img src={delivery2Img} alt="Delivery2" style={{ width: '20px', height: '20px', marginLeft: '5px' }} className="tab-icon-small" />
          </button>
          <button 
            className={`tab-btn ${location.pathname === '/admin-analitik' ? 'active' : ''}`} 
            onClick={() => navigate('/admin-analitik')}> 
            Analitik <img src={analysisImg} alt="Analysis" style={{ width: '16px', height: '16px', marginLeft: '5px' }} className="tab-icon-small" />
          </button>
        </div>

        <div className="table-container">
          <div className="table-header">
            <h3 className="table-title">User Management</h3>
            <div className="search-wrapper">
              <img src={searchImg} alt="search" className="search-icon-inside" />
              <input type="text" placeholder="Search users..." className="search-input" />
            </div>
          </div>

          <table className="user-table">
            <thead>
              <tr>
                <th>Name</th><th>Email</th><th>Farm</th><th>Farm Size</th><th>Join Date</th><th>Rentals</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {userData.map((user) => (
                <tr key={user.id}>
                  <td className="font-bold">{user.nama}</td>
                  <td className="text-gray">{user.email}</td>
                  <td>
                    <div className="farm-info">
                      <span className="farm-name">{user.lahan}</span>
                      <span className="farm-type">{user.subLahan}</span>
                    </div>
                  </td>
                  <td className="text-gray">{user.luas}</td>
                  <td className="text-gray">{user.joinDate}</td>
                  <td className="text-center">{user.rental}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-action btn-view" onClick={() => { setSelectedUser(user); setIsEditModalOpen(true); }}>
                        <img src={editImg} alt="Edit" className="action-icon" />
                      </button>
                      <button className="btn-action btn-delete" onClick={() => handleDelete(user.id)}>
                        <img src={deleteImg} alt="Delete" className="action-icon" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {isEditModalOpen && selectedUser && (
        <div className="modal-overlay">
          <div className="modal-content-edit">
            <div className="modal-header">
              <h2>Edit User Information</h2>
              <button className="close-x" onClick={() => setIsEditModalOpen(false)}>&times;</button>
            </div>
            <form className="edit-form" onSubmit={handleSaveEdit}>
              <h4 className="form-section-title">Personal Information</h4>
              <div className="form-row two-cols">
                <div className="form-group"><label>Full Name *</label><input name="nama" type="text" defaultValue={selectedUser.nama} required /></div>
                <div className="form-group"><label>Email Address *</label><input name="email" type="email" defaultValue={selectedUser.email} required /></div>
              </div>
              <h4 className="form-section-title">Farm Information</h4>
              <div className="form-row two-cols">
                <div className="form-group"><label>Farm Name *</label><input name="lahan" type="text" defaultValue={selectedUser.lahan} required /></div>
                <div className="form-group"><label>Farm Type *</label><input name="subLahan" type="text" defaultValue={selectedUser.subLahan} required /></div>
              </div>
              <div className="form-row two-cols">
                <div className="form-group"><label>Farm Size *</label><input name="luas" type="text" defaultValue={selectedUser.luas} required /></div>
                <div className="form-group">
                  <label>Account Status *</label>
                  <select name="status" defaultValue={selectedUser.status}>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="modal-actions-edit">
                <button type="submit" className="btn-submit">Save Changes</button>
                <button type="button" className="btn-cancel" onClick={() => setIsEditModalOpen(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
      <div className="admin-footer-bg"></div>
    </div>
  );
};

export default AdminPengguna;