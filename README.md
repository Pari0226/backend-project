# Backend CMS (Node.js)

A simple Content Management System (CMS) backend built with **Node.js, Express, MongoDB Atlas, and Mongoose** to learn and practice core backend development concepts. The project includes a `blog-frontend` folder that consumes the API.

> 🚧 This is a learning project and is still a work in progress.

## Features

- Create, read, update, and delete (CRUD) blog posts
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
- **Tools:** npm, Git, Postman, dotenv

## Project Structure

```
backend-project/
├── blog-frontend/     # Frontend client for the blog
├── public/            # Static files
├── src/               # Application source code
│   ├── models/        # Mongoose schemas (e.g. Post.js)
│   ├── routes/        # API routes
│   └── controllers/   # Route handlers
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

### Example Mongoose Model

```js
// src/models/Post.js
const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    author: { type: String, default: "Anonymous" },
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

## API Endpoints

| Method | Endpoint         | Description          |
|--------|------------------|----------------------|
| GET    | `/api/posts`     | Get all posts        |
| GET    | `/api/posts/:id` | Get a single post    |
| POST   | `/api/posts`     | Create a new post    |
| PUT    | `/api/posts/:id` | Update a post        |
| DELETE | `/api/posts/:id` | Delete a post        |

### Sample Request Body (POST /api/posts)

```json
{
  "title": "My First Post",
  "content": "Hello from my CMS!",
  "author": "Pari"
}
```

## What I'm Learning

- Setting up a Node.js server with Express
- Designing REST APIs and handling HTTP methods
- Connecting to MongoDB Atlas using Mongoose
- Defining schemas and models, and querying with Mongoose
- Using environment variables to keep secrets safe
- Structuring a backend project cleanly
- Using Git and GitHub for version control

## Future Improvements

- [ ] User authentication with JWT
- [ ] Role-based access (admin / editor)
- [ ] Input validation with a library like Joi
- [ ] Pagination and search
- [ ] Image uploads
- [ ] Deployment (Render / Railway)

## Author

**Pari** — [@Pari0226](https://github.com/Pari0226)

## License

This project is open source and available under the [MIT License](LICENSE).
