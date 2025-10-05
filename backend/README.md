# Backend API Setup

## Environment Variables

Create a `.env` file in the backend directory with the following variables:

```env
# MongoDB Connection
MONGO_URI=mongodb://localhost:27017/bookreview

# JWT Secret (use a strong secret in production)
JWT_SECRET=your_super_secret_jwt_key_here

# Server Port
PORT=4000
```

## Installation & Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file with the variables above

3. Start MongoDB service

4. Run the server:
```bash
npm run starts
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/profile` - Get user profile (protected)

### Example Usage

**Register:**
```bash
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"john","email":"john@example.com","password":"password123"}'
```

**Login:**
```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

**Protected Route:**
```bash
curl -X GET http://localhost:4000/api/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```
