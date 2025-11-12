import './App.css'
import {BrowserRouter, Routes, Route} from "react-router-dom";
import IntroPage from './page/IntroPage';
import Dashboard from './components/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<IntroPage/>}/>
        <Route path='/profile' 
          element={
            <ProtectedRoute>
              <Dashboard/>
            </ProtectedRoute>
          }/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
