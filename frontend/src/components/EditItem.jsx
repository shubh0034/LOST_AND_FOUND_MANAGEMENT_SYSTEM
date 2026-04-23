import { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/forms.css';

const EditItem = ({ item, onItemUpdated, token, onCancel }) => {
  const [formData, setFormData] = useState({
    itemName: '',
    description: '',
    type: 'Lost',
    location: '',
    date: '',
    contactInfo: '',
    category: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const categories = ['Electronics', 'Books', 'Documents', 'Accessories', 'Clothing', 'Sports Equipment', 'Other'];

  useEffect(() => {
    if (item) {
      const dateStr = new Date(item.date).toISOString().split('T')[0];
      setFormData({
        itemName: item.itemName,
        description: item.description,
        type: item.type,
        location: item.location,
        date: dateStr,
        contactInfo: item.contactInfo,
        category: item.category
      });
    }
  }, [item]);

  const onChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const res = await axios.put(
        `${import.meta.env.VITE_API_URL}/items/${item._id}`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSuccess('Item updated successfully!');
      setTimeout(() => {
        onItemUpdated();
      }, 1000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update item');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="edit-item-container">
      <div className="form-card">
        <h3 className="form-title">Edit Item</h3>
        
        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}
        
        <form onSubmit={onSubmit}>
          <div className="form-row">
            <div className="form-group col-md-6">
              <label className="form-label">Item Name *</label>
              <input
                type="text"
                className="form-control"
                name="itemName"
                value={formData.itemName}
                onChange={onChange}
                required
              />
            </div>
            
            <div className="form-group col-md-6">
              <label className="form-label">Type *</label>
              <select
                className="form-control"
                name="type"
                value={formData.type}
                onChange={onChange}
                required
              >
                <option value="Lost">Lost Item</option>
                <option value="Found">Found Item</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group col-md-6">
              <label className="form-label">Category *</label>
              <select
                className="form-control"
                name="category"
                value={formData.category}
                onChange={onChange}
                required
              >
                <option value="">Select a category</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            
            <div className="form-group col-md-6">
              <label className="form-label">Date *</label>
              <input
                type="date"
                className="form-control"
                name="date"
                value={formData.date}
                onChange={onChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea
              className="form-control"
              name="description"
              value={formData.description}
              onChange={onChange}
              rows="3"
              required
            ></textarea>
          </div>

          <div className="form-row">
            <div className="form-group col-md-6">
              <label className="form-label">Location *</label>
              <input
                type="text"
                className="form-control"
                name="location"
                value={formData.location}
                onChange={onChange}
                required
              />
            </div>
            
            <div className="form-group col-md-6">
              <label className="form-label">Contact Info *</label>
              <input
                type="text"
                className="form-control"
                name="contactInfo"
                value={formData.contactInfo}
                onChange={onChange}
                required
              />
            </div>
          </div>

          <div className="button-group">
            <button type="submit" className="btn btn-success" disabled={loading}>
              {loading ? 'Updating...' : 'Update Item'}
            </button>
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={onCancel}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditItem;
