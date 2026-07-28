# 📚 Book Management System

A simple CRUD (Create, Read, Update, Delete) application built using the **MERN Stack**. This project allows users to manage books by adding, viewing, updating, and deleting records.

---

## 🚀 Features

- ➕ Add a new book
- 📖 View all books
- ✏️ Update existing book details
- 🗑️ Delete a book
- 📅 Store publish date
- 💰 Store selling price
- 📱 Responsive UI using React & Tailwind CSS

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Axios
- Tailwind CSS
- React Icons

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

---

## 📂 Project Structure

```
Book-Management-System
│
├── client
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── axiosInstance.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server
│   ├── controller
│   │   └── book.controller.js
│   │
│   ├── database
│   │   └── index.js
│   │
│   ├── model
│   │   └── book.model.js
│   │
│   ├── routes
│   │   └── book.routes.js
│   │
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation

### Clone the Repository

```bash
git clone https://github.com/yourusername/book-management-system.git
```

```bash
cd book-management-system
```

---

## Backend Setup

Navigate to the server folder

```bash
cd server
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
PORT=8000
MONGODB_URI=your_mongodb_connection_string
```

Run the backend

```bash
npm start
```

or

```bash
nodemon server.js
```

Backend runs on

```
http://localhost:8000
```

---

## Frontend Setup

Navigate to client folder

```bash
cd client
```

Install dependencies

```bash
npm install
```

Run React

```bash
npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

## API Endpoints

### Add Book

```
POST /book/addbook
```

Request Body

```json
{
    "BookName":"Atomic Habits",
    "BookTitle":"Atomic Habits",
    "Author":"James Clear",
    "SellingPrice":"1200",
    "PublishDate":"2024-01-01"
}
```

---

### Get All Books

```
GET /book/booklists
```

---

### Update Book

```
PUT /book/updatebook
```

Request Body

```json
{
    "_id":"BOOK_ID",
    "BookName":"Atomic Habits",
    "BookTitle":"Atomic Habits Updated",
    "Author":"James Clear",
    "SellingPrice":"1500",
    "PublishDate":"2024-01-01"
}
```

---

### Delete Book

```
POST /book/deleted
```

Request Body

```json
{
    "Id":"BOOK_ID"
}
```

---

## MongoDB Book Schema

```javascript
{
    BookName: String,
    BookTitle: String,
    Author: String,
    SellingPrice: String,
    PublishDate: Date
}
```

---

## Screenshots

### Home Page

- Book Form
- Book List Table
- Update Book
- Delete Book

(Add screenshots here)

---

## Future Improvements

- User Authentication (JWT)
- Search Books
- Pagination
- Sorting
- Filter by Author
- Image Upload
- Book Categories
- Validation using Joi
- Toast Notifications
- Redux Toolkit

---

## Dependencies

### Backend

- express
- mongoose
- cors
- dotenv
- nodemon

### Frontend

- react
- axios
- react-icons
- tailwindcss
- vite

---

## Learning Objectives

This project demonstrates:

- REST API development with Express
- MongoDB CRUD operations using Mongoose
- React Hooks (`useState`, `useEffect`)
- Axios for API communication
- State management in React
- Component-based architecture
- Tailwind CSS styling

---

## Author

**Muhammad Rameez**

- GitHub: https://github.com/yourusername
- LinkedIn: https://linkedin.com/in/yourusername

---

## License

This project is open-source and available under the **MIT License**.
