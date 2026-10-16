# Login System 🔐

A full-stack authentication system built using React.js, Node.js, Express.js, and MongoDB Atlas. This project allows users to register and log in securely using JWT (JSON Web Token) authentication.

## 🚀 Features

- User Registration
- User Login
- JWT-based Authentication
- MongoDB Atlas Database Integration
- Password Hashing (if implemented)
- REST API using Express.js
- React.js Frontend
- Environment Variables for Sensitive Configuration

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Fetch API or Axios (depending on implementation)

### Backend
- Node.js
- Express.js
- JavaScript
- JSON Web Token (JWT)
- Mongoose

### Database
- MongoDB Atlas

## 📁 Project Structure

```text
login-system/
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── ...
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   └── ...
├── .gitignore
└── README.md
```

*Note: Update the folder structure according to your actual project.*

## ⚙️ Prerequisites

Make sure you have installed:

- Node.js and npm
- MongoDB Atlas account
- Git (optional)

## 📥 Installation and Setup

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd login-system
```

### 2. Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder and add:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_strong_random_secret
```

Replace the placeholder values with your actual configuration.

**Important:** Never share your MongoDB connection string or JWT secret publicly.

### 3. Configure MongoDB Atlas

1. Create a cluster in MongoDB Atlas.
2. Create a database user.
3. Configure Network Access to allow your development environment.
4. Copy the connection string.
5. Add it to `MONGO_URI` in your backend `.env` file.

### 4. Start the Backend

```bash
npm start
```

If your `package.json` does not define a `start` script, use:

```bash
node server.js
```

For development, if Nodemon is configured:

```bash
npm run dev
```

### 5. Set Up the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

If your React project uses Vite, run:

```bash
npm run dev
```

Open the local URL shown in your terminal.

## 🔑 Authentication Flow

1. A new user submits the registration form.
2. The backend validates the request and stores the user in MongoDB.
3. The user submits login credentials.
4. The backend verifies the credentials.
5. If authentication succeeds, the backend issues a JWT.
6. The token is used to access protected routes, if implemented.

## 🔌 API Endpoints

Update these examples to match your actual backend routes.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in an existing user |
| GET | `/api/auth/profile` | Access a protected user profile, if implemented |

## 🔒 Security Notes

- Store secrets in environment variables.
- Add `.env` to `.gitignore`.
- Never commit database credentials or JWT secrets to GitHub.
- Hash passwords using a suitable password-hashing library such as bcrypt.
- Validate user input on the backend.
- Verify JWTs on protected routes.
- Use HTTPS and appropriate security settings in production.

## 🧪 Testing

Test the registration and login APIs using Postman or another API testing tool.

Verify that:
- Valid registration requests work.
- Duplicate users are handled appropriately.
- Correct login credentials authenticate successfully.
- Incorrect credentials are rejected.
- Protected routes reject missing or invalid tokens, if implemented.

## 🌐 Deployment

The frontend and backend can be deployed separately or together.

Before deployment:
- Configure production environment variables.
- Allow the deployed backend to connect to MongoDB Atlas.
- Configure CORS for the frontend domain.
- Set the frontend's API URL to the deployed backend URL.
- Use HTTPS in production.

## 👨‍💻 Author

Name:-Diwakar kumar

GitHub:-https://github.com/Diwakar01-dev

## 📄 License

This project is for learning and development purposes. Add a suitable license if you plan to distribute it publicly.
