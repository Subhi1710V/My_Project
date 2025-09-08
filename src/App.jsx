// App.jsx
import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './components/routes/AppRoutes';
import 'bootstrap/dist/css/bootstrap.min.css'
function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
