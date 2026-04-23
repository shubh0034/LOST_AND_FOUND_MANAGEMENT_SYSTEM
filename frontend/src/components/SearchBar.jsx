import { useState } from 'react';
import '../styles/search.css';

const SearchBar = ({ onSearch }) => {
  const [searchData, setSearchData] = useState({
    name: '',
    category: '',
    type: ''
  });

  const categories = ['Electronics', 'Books', 'Documents', 'Accessories', 'Clothing', 'Sports Equipment', 'Other'];

  const handleChange = e => {
    setSearchData({
      ...searchData,
      [e.target.name]: e.target.value
    });
  };

  const handleSearch = e => {
    e.preventDefault();
    onSearch(searchData);
  };

  const handleReset = () => {
    setSearchData({ name: '', category: '', type: '' });
    onSearch({ name: '', category: '', type: '' });
  };

  return (
    <div className="search-container">
      <form onSubmit={handleSearch}>
        <div className="search-inputs">
          <div className="search-group">
            <input
              type="text"
              placeholder="Search by item name..."
              name="name"
              value={searchData.name}
              onChange={handleChange}
              className="search-input"
            />
          </div>
          
          <div className="search-group">
            <select
              name="category"
              value={searchData.category}
              onChange={handleChange}
              className="search-input"
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          
          <div className="search-group">
            <select
              name="type"
              value={searchData.type}
              onChange={handleChange}
              className="search-input"
            >
              <option value="">All Types</option>
              <option value="Lost">Lost Items</option>
              <option value="Found">Found Items</option>
            </select>
          </div>
          
          <button type="submit" className="btn btn-info">
            Search
          </button>
          
          <button 
            type="button" 
            className="btn btn-secondary"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
