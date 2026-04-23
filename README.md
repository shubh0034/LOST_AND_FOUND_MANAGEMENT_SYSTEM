# Lost & Found Item Management System

A comprehensive web-based Lost & Found Item Management System built with the MERN stack (MongoDB, Express, React, Node.js). Perfect for college campuses to efficiently manage lost and found items.

## 📋 Features

### User Authentication

- ✅ Secure user registration with email validation
- ✅ Login with JWT authentication
- ✅ Password hashing with bcryptjs
- ✅ Secure logout with token clearing
- ✅ Protected routes and endpoints

### Item Management

- ✅ Report lost items with detailed information
- ✅ Report found items with location details
- ✅ View all reported items from community
- ✅ Search items by name, category, or type
- ✅ Edit your own reported items
- ✅ Delete your own reported items
- ✅ View posted by information

### Dashboard Features

- ✅ View all items in community
- ✅ Manage your personal items
- ✅ Real-time search and filtering
- ✅ Responsive navigation
- ✅ User-friendly interface

### User Interface

- ✅ Modern, professional design with gradients
- ✅ Fully responsive & mobile-friendly
- ✅ Smooth animations and transitions
- ✅ Bootstrap integration
- ✅ Custom CSS styling

## 🛠 Tech Stack

### Backend

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **bcryptjs** - Password hashing (10 rounds)
- **jsonwebtoken** - JWT authentication (24h expiry)
- **CORS** - Cross-origin support
- **dotenv** - Environment management

### Frontend

- **React 18** - UI library
- **React Router 6** - Client-side routing
- **Axios** - HTTP client
- **Vite** - Build tool
- **Bootstrap 5** - CSS framework
- **Custom CSS** - Modern styling

## 📁 Project Structure

```
MSE2/
├── backend/
│   ├── models/
│   │   ├── Student.js          # User model
│   │   └── Item.js             # Item model
│   ├── routes/
│   │   ├── auth.js             # Auth endpoints
│   │   └── items.js            # Item CRUD & search
│   ├── middleware/
│   │   └── auth.js             # JWT middleware
│   ├── server.js               # Main server
│   ├── package.json
│   ├── .env                    # Environment variables
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.jsx       # Login form
│   │   │   ├── Register.jsx    # Registration form
│   │   │   ├── Dashboard.jsx   # Main dashboard
│   │   │   ├── Navbar.jsx      # Navigation
│   │   │   ├── AddItem.jsx     # Report item form
│   │   │   ├── ItemList.jsx    # Items grid
│   │   │   ├── SearchBar.jsx   # Search filters
│   │   │   └── EditItem.jsx    # Edit item form
│   │   ├── styles/
│   │   │   ├── auth.css        # Auth pages styling
│   │   │   ├── dashboard.css   # Dashboard styling
│   │   │   ├── forms.css       # Forms styling
│   │   │   ├── items.css       # Items grid styling
│   │   │   ├── search.css      # Search styling
│   │   │   ├── navbar.css      # Navbar styling
│   │   │   └── index.css       # Global styles
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   ├── .env
│   └── .env.example
│
└── README.md
```

## 🚀 Installation & Setup

### Prerequisites

- **Node.js** v14+
- **npm** or **yarn**
- **MongoDB** (local or Atlas cloud)
- **Git**

### Backend Setup

1. **Navigate to backend:**

   ```bash
   cd backend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Create .env file:**

   ```bash
   cp .env.example .env
   ```

4. **Configure .env:**

   ```
   MONGO_URI=mongodb://localhost:27017/lost-found
   JWT_SECRET=your_super_secret_key_12345
   PORT=5000
   NODE_ENV=development
   ```

5. **Start backend:**
   ```bash
   npm run dev
   ```
   Server runs on: `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend:**

   ```bash
   cd frontend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Create .env file:**

   ```bash
   cp .env.example .env
   ```

4. **Configure .env:**

   ```
   VITE_API_URL=http://localhost:5000/api
   ```

5. **Start frontend:**
   ```bash
   npm run dev
   ```
   Frontend runs on: `http://localhost:5173`

## 📡 API Endpoints

### Authentication Routes

| Method | Endpoint               | Description       | Auth Required |
| ------ | ---------------------- | ----------------- | ------------- |
| POST   | `/api/register`        | Register new user | ❌ No         |
| POST   | `/api/login`           | User login        | ❌ No         |
| GET    | `/api/profile`         | Get user profile  | ✅ Yes        |
| PUT    | `/api/update-password` | Change password   | ✅ Yes        |

### Item Routes

| Method | Endpoint         | Description      | Auth Required |
| ------ | ---------------- | ---------------- | ------------- |
| POST   | `/api/items`     | Create new item  | ✅ Yes        |
| GET    | `/api/items`     | Get all items    | ❌ No         |
| GET    | `/api/items/:id` | Get item by ID   | ❌ No         |
| GET    | `/api/my-items`  | Get user's items | ✅ Yes        |
| GET    | `/api/search`    | Search items     | ❌ No         |
| PUT    | `/api/items/:id` | Update item      | ✅ Yes        |
| DELETE | `/api/items/:id` | Delete item      | ✅ Yes        |

### Search Query Parameters

```bash
GET /api/search?name=laptop&category=Electronics&type=Lost
```

- `name` - Item name (case-insensitive)
- `category` - Item category
- `type` - Lost or Found

## 🗄️ Database Schema

### User Model

```javascript
{
  name: String (required),
  email: String (unique, required),
  password: String (hashed, required),
  createdAt: Date,
  updatedAt: Date
}
```

### Item Model

```javascript
{
  itemName: String (required),
  description: String (required),
  type: String (enum: ['Lost', 'Found'], required),
  location: String (required),
  date: Date (required),
  contactInfo: String (required),
  category: String (required),
  student: ObjectId (ref: 'Student', required),
  createdAt: Date,
  updatedAt: Date
}
```

## 📖 Usage Guide

### Registration

1. Click **"Register"** in navbar
2. Enter Name, Email, Password
3. Confirm password
4. Click **"Register"** button
5. Auto-login and redirect to dashboard

### Login

1. Click **"Login"** in navbar
2. Enter Email and Password
3. Click **"Login"** button
4. Access your dashboard

### Report Lost Item

1. Go to Dashboard → **"Report Item"** tab
2. Fill form with:
   - Item Name (e.g., "Blue Backpack")
   - Type: **Lost**
   - Category (e.g., Electronics)
   - Date lost
   - Description with details
   - Location where lost
   - Your contact information
3. Click **"Report Item"**

### Report Found Item

1. Go to Dashboard → **"Report Item"** tab
2. Fill form with:
   - Item Name
   - Type: **Found**
   - Category
   - Date found
   - Description
   - Location where found
   - Your contact information
3. Click **"Report Item"**

### Search Items

1. Go to Dashboard → **"All Items"** tab
2. Use filters:
   - Search by name
   - Filter by category
   - Filter by type (Lost/Found)
3. Click **"Search"** to apply
4. Click **"Reset"** to clear

### Manage Your Items

1. Go to Dashboard → **"My Items"** tab
2. View your reported items
3. Click **"Edit"** to modify
4. Click **"Delete"** to remove (confirmation required)

### Logout

- Click **"Logout"** in navbar/dashboard
- Token cleared from localStorage
- Redirect to login page

## 🏷️ Item Categories

- Electronics
- Books
- Documents
- Accessories
- Clothing
- Sports Equipment
- Other

## 🔒 Security Features

- ✅ **Bcryptjs** password hashing (10 salt rounds)
- ✅ **JWT** tokens (24-hour expiration)
- ✅ **Protected routes** with middleware
- ✅ **Input validation** front & backend
- ✅ **CORS** enabled for safety
- ✅ **Authorization checks** for CRUD operations
- ✅ **Password confirmation** on registration
- ✅ **Secure logout** with token removal

## 🐛 Error Handling

System handles:

- ❌ Invalid login credentials
- ❌ Duplicate email registration
- ❌ Unauthorized item access
- ❌ Missing required fields
- ❌ Database connection failures
- ❌ Token expiration
- ❌ File upload errors

## 🌟 Key Features Details

### Real-time Search

- Case-insensitive name search
- Multi-filter support
- Instant results

### Responsive Design

- Mobile-first approach
- Tablets & desktop optimized
- Touch-friendly UI
- Modern gradients

### User Experience

- Smooth animations
- Loading states
- Error messages
- Success notifications
- Confirmation dialogs

## 🔧 Troubleshooting

### MongoDB Connection Failed

```bash
# Start MongoDB
mongod

# Verify MONGO_URI in .env
# Example: mongodb://localhost:27017/lost-found
```

### Frontend Not Connecting

```bash
# 1. Check backend is running
# 2. Verify VITE_API_URL in frontend/.env
# 3. Check CORS in backend
# 4. Check browser console for errors
```

### Token Issues

```bash
# Clear localStorage
localStorage.clear()

# Clear browser cache
# Ctrl+Shift+Delete (Windows/Linux)
# Cmd+Shift+Delete (Mac)
```

### Port Already in Use

```bash
# Change port in .env or use different port
# Kill process on port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or use different port
PORT=5001 npm run dev
```

## 📋 Checklist Before Production

- [ ] Update MongoDB URI to production
- [ ] Change JWT_SECRET to strong value
- [ ] Enable HTTPS
- [ ] Set NODE_ENV=production
- [ ] Configure CORS for production domain
- [ ] Set up error logging
- [ ] Add rate limiting
- [ ] Enable request validation
- [ ] Test all API endpoints
- [ ] Test authentication flow
- [ ] Test search functionality
- [ ] Performance optimization

## 🚀 Deployment

### Backend (Render/Heroku)

1. Push to GitHub
2. Connect repository
3. Set environment variables
4. Deploy

### Frontend (Vercel/Netlify)

1. Push to GitHub
2. Connect repository
3. Update API URLs
4. Auto-deploy on push

## 📞 Support & Contact

For issues, questions, or contributions:

1. Check troubleshooting section
2. Review API documentation
3. Check browser console for errors
4. Create GitHub issue

## 📄 License

MIT License - Open source project

## 👨‍💼 Author

**Student Authentication & Lost & Found System**

---

### Version History

**v2.0** - Lost & Found System

- ✅ Item management system
- ✅ Advanced search
- ✅ Modern UI design
- ✅ Comprehensive documentation

**v1.0** - Student Auth System

- Basic authentication
- User profile management
- Password update

---

**🎯 Happy Lost & Finding! 📦**

1. Register a new account
2. Login with credentials
3. Access dashboard to view/update profile
4. Logout securely
