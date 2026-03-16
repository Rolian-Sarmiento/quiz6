import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';
import Login from './screens/Login';
import SignUp from './screens/SignUp';
import ApplySeller from './screens/ApplySeller';
import UserScreen from './screens/UserScreen';
import Dashboard from './screens/Dashboard';
import Profile from './screens/Profile';
import Header from './components/Header';
import Chatbot from './components/Chatbot';

function App() {
  return (
    <Router>
      <Header />
        <main className="py-3">
          <Container>
            <Routes>
              <Route path="/" element={<HomeScreen />} />
              <Route path="/service/:id" element={<DetailScreen />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<SignUp />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/apply" element={<ApplySeller />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/admin/users" element={<UserScreen />} />
            </Routes>
          </Container>
        </main>
        <Chatbot />
      </Router>
  );
}

export default App;