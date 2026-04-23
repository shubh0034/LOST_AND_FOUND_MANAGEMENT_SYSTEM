import '../styles/items.css';

const ItemList = ({ items, onEdit, onDelete, token }) => {
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getTypeClass = (type) => {
    return type === 'Lost' ? 'type-lost' : 'type-found';
  };

  if (items.length === 0) {
    return (
      <div className="no-items">
        <p>No items found</p>
      </div>
    );
  }

  return (
    <div className="items-grid">
      {items.map(item => (
        <div key={item._id} className="item-card">
          <div className="item-header">
            <span className={`item-type ${getTypeClass(item.type)}`}>
              {item.type}
            </span>
            <span className="item-category">{item.category}</span>
          </div>
          
          <h4 className="item-name">{item.itemName}</h4>
          
          <p className="item-description">{item.description}</p>
          
          <div className="item-details">
            <div className="detail">
              <span className="label">Location:</span>
              <span className="value">{item.location}</span>
            </div>
            <div className="detail">
              <span className="label">Date:</span>
              <span className="value">{formatDate(item.date)}</span>
            </div>
            <div className="detail">
              <span className="label">Contact:</span>
              <span className="value">{item.contactInfo}</span>
            </div>
            <div className="detail">
              <span className="label">Posted by:</span>
              <span className="value">{item.student?.name}</span>
            </div>
          </div>
          
          {user && item.student?._id === user.id && (
            <div className="item-actions">
              <button 
                className="btn btn-sm btn-warning"
                onClick={() => onEdit(item)}
              >
                Edit
              </button>
              <button 
                className="btn btn-sm btn-danger"
                onClick={() => {
                  if (window.confirm('Are you sure you want to delete this item?')) {
                    onDelete(item._id);
                  }
                }}
              >
                Delete
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ItemList;
