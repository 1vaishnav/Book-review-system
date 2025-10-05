/*import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
//import Layout from './components/Layout';
//import ProtectedRoute from './components/ProtectedRoute';

// Pages
import SignupPage from './pages/SignupPage';
import Login from './pages/Login';
//import BookListPage from './pages/BookListPage';
//import BookDetailsPage from './pages/BookDetailsPage';
//import AddEditBookPage from './pages/AddEditBookPage';
//import ProfilePage from './pages/ProfilePage';


function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Public Routes }
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/login" element={<Login />} />
            
            {/* Protected Routes }
            <Route path="/" element={
              <ProtectedRoute>
                <BookListPage />
              </ProtectedRoute>
            } />
            {/*
            <Route path="/book/:id" element={
              <ProtectedRoute>
                <BookDetailsPage />
              </ProtectedRoute>
            } />
            
            <Route path="/add-book" element={
              <ProtectedRoute>
                <AddEditBookPage />
              </ProtectedRoute>
            } />
            
            <Route path="/edit-book/:id" element={
              <ProtectedRoute>
                <AddEditBookPage />
              </ProtectedRoute>
            } />
            
            <Route path="/profile" element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            } />
            }
            {/* Redirect unknown routes to home }
            <Route path="#" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}
*/
//export default App;
import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import SignupPage from './pages/SignupPage'; // <-- import SignupPage
import Login from './pages/Login';           // <-- import Login
import Navbar from './components/Navbar';
import Footer from './components/footer';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // important for styling
import ProfilePage from './pages/ProfilePage';

const App = () => {
  return (
    <div className="mx-4 sm:mx-[10%]">
      <ToastContainer />
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/signup' element={<SignupPage />} />
        <Route path='/login' element={<Login />} />
        <Route path='profile' element={<ProfilePage/>}/>
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
