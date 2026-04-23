import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AddItem from './AddItem';
import ItemList from './ItemList';
import SearchBar from './SearchBar';
import EditItem from './EditItem';
import '../styles/dashboard.css';

const Dashboard = () => {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [student, setStudent] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState('all'); // 'all', 'my-items', 'add'
  const [editingItem, setEditingItem] = useState(null);
  const navigate = useNavigate();

  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    const userStr = localStorage.getItem('user');
    if (userStr) {
      setStudent(JSON.parse(userStr));
    }

    fetchAllItems();
  }, [token, navigate]);

  const fetchAllItems = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/items`);
      setItems(res.data);
      setFilteredItems(res.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch items');
    } finally {
      setLoading(false);
    }
  };

  const fetchMyItems = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/my-items`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setItems(res.data);
      setFilteredItems(res.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch your items');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (searchData) => {
    try {
      const params = new URLSearchParams();
      if (searchData.name) params.append('name', searchData.name);
      if (searchData.category) params.append('category', searchData.category);
      if (searchData.type) params.append('type', searchData.type);

      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/search?${params.toString()}`
      );
      setFilteredItems(res.data);
      setError('');
    } catch (err) {
      setError('Search failed');
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
  };

  const handleDelete = async (itemId) => {
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/items/${itemId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchMyItems();
      setError('');
    } catch (err) {
      setError('Failed to delete item');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleViewChange = (newView) => {
    setView(newView);
    setEditingItem(null);
    if (newView === 'all') {
      fetchAllItems();
    } else if (newView === 'my-items') {
      fetchMyItems();
    }
  };

  if (!student) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>Lost & Found Management System</h1>
          <p>Welcome, {student.name}!</p>
        </div>
        <button className="btn btn-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="dashboard-nav">
        <button
          className={`nav-btn ${view === 'all' ? 'active' : ''}`}
          onClick={() => handleViewChange('all')}
        >
          All Items
        </button>
        <button
          className={`nav-btn ${view === 'my-items' ? 'active' : ''}`}
          onClick={() => handleViewChange('my-items')}
        >
          My Items
        </button>
        <button
          className={`nav-btn ${view === 'add' ? 'active' : ''}`}
          onClick={() => {
            setView('add');
            setEditingItem(null);
          }}
        >
          Report Item
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="dashboard-content">
        {view === 'add' && (
          <AddItem 
            onItemAdded={() => {
              handleViewChange('my-items');
            }} 
            token={token}
          />
        )}

        {view === 'all' && (
          <>
            <SearchBar onSearch={handleSearch} />
            {loading ? (
              <div className="loading">Loading items...</div>
            ) : (
              <ItemList 
                items={filteredItems} 
                onEdit={handleEdit}
                onDelete={handleDelete}
                token={token}
              />
            )}
          </>
        )}

        {view === 'my-items' && (
          <>
            {editingItem ? (
              <EditItem
                item={editingItem}
                onItemUpdated={() => {
                  setEditingItem(null);
                  fetchMyItems();
                }}
                token={token}
                onCancel={() => setEditingItem(null)}
              />
            ) : (
              <>
                {loading ? (
                  <div className="loading">Loading your items...</div>
                ) : (
                  <ItemList 
                    items={filteredItems} 
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    token={token}
                  />
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;