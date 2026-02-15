import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import JobDetails from './pages/JobDetails';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ApplyJob from './pages/ApplyJob';
import MyApplications from './pages/MyApplications';
import ProtectedRoute from './components/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <div className="App min-h-screen flex flex-col">
      <Navbar />

      <ScrollToTop>
        <main className="grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/job/:id" element={<JobDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/apply/:id" element={
              <ProtectedRoute>
                <ApplyJob />
              </ProtectedRoute>
            } />
            <Route path="/my-applications" element={<MyApplications />} />
          </Routes>
        </main>
      </ScrollToTop>

      <Footer />
    </div>
  );
}

export default App;