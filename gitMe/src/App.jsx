import { Routes, Route } from 'react-router-dom';
import AuthLayout from './layout/authLayout';
import AppLayout from './layout/appLayOut';
import SignupPage from './pages/Signup';
import axios from 'axios'

function App() {

  
  return (
    <>
      <Routes>

        {/* Authentication main */}
        <Route element={<AuthLayout />}>
          <Route path='/' element={<SignupPage />} />
        </Route>

        {/* The user experience main */}
        <Route element={<AppLayout />}>
          {/* Add your protected routes here */}
        </Route>

      </Routes>
    </>
  );
}

export default App;