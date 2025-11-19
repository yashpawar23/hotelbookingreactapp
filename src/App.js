import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import './index.css'; // or your main CSS file
import AppRoutes from './routes/AppRoutes';

const App = () => {
  return (
    <Router>
      <AppRoutes/>
    </Router>
  );
};

export default App;
