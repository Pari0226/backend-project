# Backend CMS (Node.js)

A simple Content Management System (CMS) backend built with **Node.js, Express, MongoDB Atlas, and Mongoose** to learn and practice core backend development concepts. It includes JWT authentication and image uploads. The project also has a `blog-frontend` folder that consumes the API.

> 🚧 This is a learning project and is still a work in progress.

## Features

- Create, read, update, and delete (CRUD) blog posts
- User registration and login with **JWT authentication**
- Password hashing with bcrypt
- Protected routes using auth middleware
- **Image uploads** for posts
- RESTful API design
- Cloud database with MongoDB Atlas
- Schema-based data modeling with Mongoose
- Environment-based configuration using `dotenv`
- Basic error handling and validation

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB Atlas (cloud)
- **ODM:** Mongoose
- **Authentication:** JSON Web Tokens (JWT), bcryptjs
- **File Uploads:** Multer
- **Tools:** npm, Git, Postman, dotenv

## Project Structure

```
backend-project/
├── blog-frontend/     # Frontend client for the blog
├── public/            # Static files
│   └── uploads/       # Uploaded images
├── src/               # Application source code
│   ├── models/        # Mongoose schemas (User.js, Post.js)
│   ├── routes/        # API routes
│   ├── controllers/   # Route handlers
│   └── middleware/    # Auth and upload middleware
├── index.js           # Entry point of the server
├── package.json
└── .gitignore
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm
- A free [MongoDB Atlas](https://www.mongodb.com/atlas) account

### Installation

```bash
# Clone the repository
git clone https://github.com/Pari0226/backend-project.git

# Go into the project folder
cd backend-project

# Install dependencies
npm install
```

### Setting Up MongoDB Atlas

1. Sign up or log in at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Create a new **free (M0) cluster**.
3. Go to **Database Access** and create a database user with a username and password.
4. Go to **Network Access** and add your IP address (use `0.0.0.0/0` for development only).
5. Click **Connect** on your cluster, choose **Drivers**, and copy the connection string.
6. Replace `<password>` in the string with your database user's password.

### Environment Variables

Create a `.env` file in the root folder:

```env
PORT=3000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/cms?retryWrites=true&w=majority
JWT_SECRET=your_long_random_secret_key
JWT_EXPIRES_IN=7d
```

> ⚠️ Never commit your `.env` file. Make sure it is listed in `.gitignore`.

### Connecting to the Database with Mongoose

```js
require("dotenv").config();
const mongoose = require("mongoose");

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB Atlas"))
  .catch((err) => console.error("Connection error:", err));
```

### Example Mongoose Models

```js
// src/models/User.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, minlength: 6 },
    role: { type: String, enum: ["admin", "editor"], default: "editor" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
```

```js
// src/models/Post.js
const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    image: { type: String }, // path or URL of the uploaded image
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    published: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Post", postSchema);
```

### Run the Server

```bash
node index.js
```

The server will start at `http://localhost:3000`.

## Authentication

Protected routes require a JWT in the `Authorization` header:

```
Authorization: Bearer <your_token>
```

Log in to receive a token, then include it in requests to protected routes.

## API Endpoints

### Auth

| Method | Endpoint             | Description                  | Access |
|--------|----------------------|------------------------------|--------|
| POST   | `/api/auth/register` | Register a new user          | Public |
| POST   | `/api/auth/login`    | Log in and receive a JWT     | Public |

### Posts

| Method | Endpoint         | Description                        | Access        |
|--------|------------------|------------------------------------|---------------|
| GET    | `/api/posts`     | Get all posts                      | Public        |
| GET    | `/api/posts/:id` | Get a single post                  | Public        |
| POST   | `/api/posts`     | Create a post (with image upload)  | Authenticated |
| PUT    | `/api/posts/:id` | Update a post                      | Authenticated |
| DELETE | `/api/posts/:id` | Delete a post                      | Authenticated |

### Sample Requests

**Register / Login (JSON)**

```json
{
  "name": "Pari",
  "email": "pari@example.com",
  "password": "secret123"
}
```

**Create Post (`multipart/form-data`)**

| Field     | Type | Value                  |
|-----------|------|------------------------|
| `title`   | Text | My First Post          |
| `content` | Text | Hello from my CMS!     |
| `image`   | File | your-image.jpg         |

## What I'm Learning

- Setting up a Node.js server with Express
- Designing REST APIs and handling HTTP methods
- Connecting to MongoDB Atlas using Mongoose
- Defining schemas and models, and querying with Mongoose
- Implementing authentication with JWT and password hashing
- Protecting routes with middleware
- Handling file uploads with Multer
- Using environment variables to keep secrets safe
- Structuring a backend project cleanly
- Using Git and GitHub for version control

## Future Improvements

- [ ] Role-based access control (admin / editor permissions)
- [ ] Input validation with a library like Joi
- [ ] Pagination and search
- [ ] Cloud image storage (Cloudinary / S3)
- [ ] Deployment (Render / Railway)

## Author

**Pari** — [@Pari0226](https://github.com/Pari0226)

## License

This project is open source and available under the [MIT License](LICENSE).
