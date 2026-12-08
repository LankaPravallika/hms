import React, { createContext } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Doctors from "./Doctors";
import Patients from "./Patients";
import Home from "./Home";
import Navbar from "./Navbar";
import NotFound from "./Notfound";
import SinglePatient from "./SinglePatient";
import ProtectedRoute from "./ProtectedRoute";

// Create Context
export const HelloContext = createContext();

function App() {

    const HospitalInfo = {
        name: "Pravallika Hospitals",
        CEO: "Vallika",
        CoFounder: "Kumar"
    };

    return (
        <HelloContext.Provider value={HospitalInfo}>

            <BrowserRouter>

                <Navbar />

                <Routes>

                    <Route path="/" element={<Home />} />

                    <Route path="/login" element={<Login />} />

                    <Route
                        path="/patients"
                        element={
                            <ProtectedRoute>
                                <Patients />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/doctors"
                        element={
                            <ProtectedRoute>
                                <Doctors />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/patients/:id"
                        element={<SinglePatient />}
                    />

                    <Route path="*" element={<NotFound />} />

                </Routes>

            </BrowserRouter>

        </HelloContext.Provider>
    );
}

export default App;