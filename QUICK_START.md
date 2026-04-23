# 🚀 Quick Start Guide

## Prerequisites

- Node.js v14+
- MongoDB running locally or Atlas account
- Git

## 5-Minute Setup

### Step 1: Backend Setup (2 minutes)

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env (update MONGO_URI if needed)
# Default: MONGO_URI=mongodb://localhost:27017/lost-found
# Default: JWT_SECRET=your_jwt_secret_key_here

# Start backend
npm run dev
```

✅ Backend running on: http://localhost:5000

---

### Step 2: Frontend Setup (2 minutes)

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start frontend
npm run dev
```

✅ Frontend running on: http://localhost:5173

---

### Step 3: Test Application (1 minute)

1. Open http://localhost:5173 in browser
2. Click "Register" → Create account
3. Go to "Report Item" → Add an item
4. Go to "All Items" → See your item
5. Go to "My Items" → Edit/Delete
6. Use search to filter items

---

## 📝 Test Credentials

After registration, you can use any credentials:

- Email: `test@example.com`
- Password: `Test@123`

---

## 🐛 Common Issues

### Issue: MongoDB Connection Error

```
Solution: Ensure MongoDB is running
mongod
```

### Issue: Port 5000 in use

```
Solution: Change PORT in backend/.env
PORT=5001
```

### Issue: API not connecting

```
Solution: Check frontend/.env has correct URL
VITE_API_URL=http://localhost:5000/api
```

### Issue: Can't see items after adding

```
Solution: Refresh page or check browser console for errors
```

---

## 📱 Features Available

### On Login

- View all lost & found items
- Search by name, category, or type
- See who posted each item
- Contact information visible

### Your Dashboard

- Report new lost/found items
- Edit your items
- Delete your items
- View only your items

### Item Information

- Item name & description
- Type (Lost/Found)
- Category (7 options)
- Date reported
- Location
- Contact info
- Posted by

---

## 🎨 UI Highlights

- ✨ Modern gradient design
- 📱 Fully responsive layout
- ⚡ Smooth animations
- 🎯 Intuitive navigation
- 🔒 Secure authentication

---

## 📚 Next Steps

1. **Add Database**: Use MongoDB Atlas (cloud)
2. **Add Images**: Store item photos
3. **Add Map**: Location visualization
4. **Add Notifications**: Email alerts
5. **Deploy**: Render (backend) + Vercel (frontend)

---

## 💡 Tips

- Use meaningful item descriptions
- Include clear location details
- Update contact info for safety
- Search before reporting duplicates
- Check "All Items" regularly

---

For detailed documentation, see: **README.md**

**Happy Lost & Finding! 📦**
