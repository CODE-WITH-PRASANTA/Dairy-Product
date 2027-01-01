import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import MainLayout from "./Layout/MainLayout/MainLayout";

import Login from "./Components/Login/Login";
import Dashboard from "./Pages/Dashboard/Dashboard";


import "./App.css";
import ProtectedRoutes from "./Components/ProtectedRoutes/ProtectedRoutes";
import AddProducts from "./Components/AddProducts/AddProducts";
import ManageProduct from "./Components/ManageProduct/ManageProduct";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Login */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* Protected Admin Pages */}
        <Route element={<ProtectedRoutes/>}>
          <Route element={<MainLayout />}>

            <Route
              path="/dashboard"
              element={<Dashboard />}
            />
            
            <Route path="/products/add" element={<AddProducts/>} />
            <Route path="/products" element={<ManageProduct/>} />

          </Route>
        </Route>

        {/* Default Route */}
        <Route
          path="/"
          element={<Navigate to="/dashboard" replace />}
        />

        {/* Not Found */}
        <Route
          path="*"
          element={<Navigate to="/dashboard" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
};

export default App;