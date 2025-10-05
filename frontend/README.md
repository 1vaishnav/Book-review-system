# Book Management App Frontend

A modern React.js frontend application for managing books and reviews. Built with React functional components, hooks, and modern JavaScript.

## Features

- **User Authentication**: Signup and login with JWT token management
- **Book Management**: View, add, edit, and delete books
- **Review System**: Add, edit, and delete book reviews
- **User Profile**: View personal books and reviews
- **Responsive Design**: Mobile-friendly interface
- **Form Validation**: Client-side validation for all forms
- **Loading States**: Proper loading indicators for API calls
- **Error Handling**: Comprehensive error handling and user feedback

## Pages

1. **Signup Page** (`/signup`) - User registration form
2. **Login Page** (`/login`) - User authentication form
3. **Book List Page** (`/`) - Home page showing all books with pagination
4. **Book Details Page** (`/book/:id`) - Individual book details with reviews
5. **Add/Edit Book Page** (`/add-book`, `/edit-book/:id`) - Book management form
6. **Profile Page** (`/profile`) - User's books and reviews

## Tech Stack

- **React 19.1.1** - Frontend framework
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API calls
- **Tailwind CSS** - Utility-first CSS framework for styling
- **JavaScript ES6+** - Modern JavaScript features

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.jsx      # Main layout wrapper
│   ├── BookCard.jsx    # Book display card
│   ├── ReviewForm.jsx  # Review submission form
│   ├── LoadingSpinner.jsx # Loading indicator
│   └── ProtectedRoute.jsx # Route protection
├── contexts/           # React contexts
│   └── AuthContext.jsx # Authentication context
├── hooks/              # Custom React hooks
│   ├── useApi.js      # API call hook
│   └── useForm.js     # Form management hook
├── pages/              # Page components
│   ├── SignupPage.jsx
│   ├── LoginPage.jsx
│   ├── BookListPage.jsx
│   ├── BookDetailsPage.jsx
│   ├── AddEditBookPage.jsx
│   └── ProfilePage.jsx
├── services/           # API services
│   └── api.js         # Axios configuration and API calls
├── App.jsx            # Main app component
└── App.css            # Global styles
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API server running

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure API endpoint**:
   - Update the `baseURL` in `src/services/api.js`
   - Default: `http://localhost:3001/api`
   - Set environment variable `REACT_APP_API_URL` if needed

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Open browser**:
   - Navigate to `http://localhost:5173`
   - The app will automatically reload on changes

### Tailwind CSS

This project uses Tailwind CSS for all styling. The configuration is already set up in:
- `tailwind.config.js` - Tailwind configuration
- `postcss.config.js` - PostCSS configuration
- `src/index.css` - Contains Tailwind directives

All components use Tailwind utility classes for styling. No custom CSS files are needed.

## API Integration

The app expects the following API endpoints:

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Books
- `GET /api/books` - Get all books (with pagination)
- `GET /api/books/:id` - Get book by ID
- `POST /api/books` - Create new book
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book
- `GET /api/books/user` - Get user's books

### Reviews
- `GET /api/books/:id/reviews` - Get book reviews
- `POST /api/books/:id/reviews` - Create review
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review
- `GET /api/reviews/user` - Get user's reviews

## Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=http://localhost:3001/api
```

## Key Features Implementation

### Authentication
- JWT token stored in localStorage
- Automatic token refresh on API calls
- Protected routes with redirect to login
- Context-based authentication state management

### Form Validation
- Real-time validation feedback
- Custom validation rules
- Error message display
- Form state management with custom hooks

### API Integration
- Axios interceptors for token management
- Automatic error handling
- Loading states for all API calls
- Request/response transformation

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interface
- Optimized for all screen sizes

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style

- Functional components with hooks
- Modern JavaScript (ES6+)
- Consistent naming conventions
- Comprehensive error handling
- Responsive CSS with modern features

## Deployment

1. **Build the app**:
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your hosting service

3. **Configure environment variables** on your hosting platform

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.