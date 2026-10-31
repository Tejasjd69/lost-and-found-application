# Campus Lost & Found

A simple, clean web app for college students to post and find lost/found items on campus. Built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- Post a **Lost** or **Found** item with a photo, description, location, date, and contact info
- Browse Lost Items and Found Items as cards
- Search by item name, location, or description
- Filter by type (All / Lost / Found) and by location
- Edit and delete your own posts
- Tap "Contact Person" to call the poster directly (`tel:` link)
- Fully responsive, mobile-friendly design

## Tech Stack

- **Frontend:** React (Vite), React Router
- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas (via Mongoose)
- **Image storage:** Cloudinary (image URLs are stored in MongoDB; the images themselves live on Cloudinary, not in the database)

## Project Structure

```
lost-and-found/
├── backend/
│   ├── models/Item.js
│   ├── routes/itemRoutes.js
│   ├── controllers/itemController.js
│   ├── middleware/upload.js         # Cloudinary + multer config
│   ├── middleware/errorHandler.js
│   ├── server.js
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/              # Navbar, ItemCard, SearchFilterBar, Footer
│   │   ├── pages/                   # Home, ItemsPage, PostItem, NotFound
│   │   ├── services/api.js          # All API calls live here
│   │   └── App.jsx
│   └── .env.example
└── README.md
```

## 1. Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) account
- A free [Cloudinary](https://cloudinary.com/users/register/free) account

## 2. MongoDB Atlas Setup

1. Create a free cluster at [cloud.mongodb.com](https://cloud.mongodb.com).
2. Under **Database Access**, create a database user with a username and password.
3. Under **Network Access**, add your IP address (or `0.0.0.0/0` to allow access from anywhere, useful while developing).
4. Click **Connect** on your cluster → **Drivers** → copy the connection string. It looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. Replace `<username>` and `<password>` with your database user's credentials, and add a database name before the `?`, e.g. `.../lostandfound?retryWrites=true...`.

## 3. Cloudinary Setup

1. Sign up at [cloudinary.com](https://cloudinary.com/users/register/free).
2. On your Cloudinary dashboard, copy your **Cloud Name**, **API Key**, and **API Secret**.

## 4. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Open `backend/.env` and fill in your real values:

```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/lostandfound?retryWrites=true&w=majority
PORT=5000
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

You should see:

```
✅ Connected to MongoDB Atlas
🚀 Server running on http://localhost:5000
```

Test it's alive: open [http://localhost:5000/api/health](http://localhost:5000/api/health) in your browser.

## 5. Frontend Setup

Open a **new terminal** (keep the backend running):

```bash
cd frontend
npm install
cp .env.example .env
```

The default `frontend/.env` already points to the backend:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the URL it prints (usually [http://localhost:5173](http://localhost:5173)).

## 6. Using the App

1. Go to the homepage and click **I Lost Something** or **I Found Something**.
2. Fill in the item name, upload a photo, description, location, date, and contact number, then click **Post Item**.
3. Visit **Lost Items** or **Found Items** to see all posts as cards.
4. Use the search bar to search by item name, location, or description.
5. Click **Contact Person** on a card to call the poster (on mobile, this opens the phone dialer).
6. Click **Edit** on a card to update a post, or **Delete** to remove it.

## API Reference

| Method | Endpoint             | Description                    |
| ------ | --------------------- | ------------------------------- |
| GET    | `/api/items`           | Get all items (supports `?type=`, `?search=`, `?location=`) |
| GET    | `/api/items/lost`      | Get lost items only            |
| GET    | `/api/items/found`     | Get found items only           |
| GET    | `/api/items/:id`       | Get a single item              |
| POST   | `/api/items`           | Create a new item (multipart form with `image` field) |
| PUT    | `/api/items/:id`       | Update an item                 |
| DELETE | `/api/items/:id`       | Delete an item                 |

## Troubleshooting

- **"MONGO_URI is not set"** — you haven't created `backend/.env`, or it's missing `MONGO_URI`.
- **Backend can't connect to MongoDB** — double-check your Atlas username/password and that your current IP is allowed under Network Access.
- **Image upload fails** — double-check your Cloudinary credentials in `backend/.env`.
- **Frontend shows "Something went wrong. Please check your connection"** — make sure the backend is running on the port set in `VITE_API_URL`.
- **CORS errors in the browser console** — make sure `CLIENT_URL` in `backend/.env` matches the URL your frontend runs on.

## Notes

- Credentials are never hardcoded — both `backend/.env` and `frontend/.env` are gitignored. Only the `.env.example` files are committed.
- Images are uploaded to Cloudinary; only the resulting URL is stored in MongoDB, keeping the database small and fast.
