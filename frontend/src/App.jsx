import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import './App.css';

import { Landing } from './pages/home/Landing';
import { Login } from './pages/auth/Login';
import { SignUp } from './pages/auth/SignUp';
import { VerifyCampus } from './pages/auth/VerifyCampus';
import { Home } from './pages/home/Home';

import { SearchItems } from './pages/items/SearchItems';
import { PostItem } from './pages/items/PostItem';
import { SavedItems } from './pages/items/SavedItems';
import { ItemDetails } from './pages/items/ItemDetails';
import { Chat } from './pages/chat/Chat';
import { Inbox } from './pages/chat/Inbox';
import { Analytics } from './pages/home/Analytics';

const ProtectedRoute = ({ children, requireVerification = true }) => {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  if (requireVerification && !user.is_verified) {
    return <Navigate to="/verify" replace />;
  }
  
  return children;
};

const AppContent = () => {
  return (
    <>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/verify" element={<ProtectedRoute requireVerification={false}><VerifyCampus /></ProtectedRoute>} />
          
          <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/items" element={<ProtectedRoute><SearchItems /></ProtectedRoute>} />
          <Route path="/items/:id" element={<ProtectedRoute><ItemDetails /></ProtectedRoute>} />
          <Route path="/saved" element={<ProtectedRoute><SavedItems /></ProtectedRoute>} />
          <Route path="/post-item" element={<ProtectedRoute><PostItem /></ProtectedRoute>} />
          <Route path="/chat" element={<ProtectedRoute><Inbox /></ProtectedRoute>} />
          <Route path="/chat/:itemId/:otherUserId" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
          <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
        </Routes>
      </main>
    </>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
