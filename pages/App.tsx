
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import { AppLayout } from '../components/layout';
import { ScrollToTop } from '../components/helpers';
import { ProtectedRoute } from '../components/auth';

import HomePage from './HomePage';
import AboutPage from './AboutPage';
import ServicesPage from './ServicesPage';
import ContactPage from './ContactPage';
import BookingPage from './BookingPage';
import StatusPage from './StatusPage';
import AdminLoginPage from './admin/AdminLoginPage';
import AdminBookingsPage from './admin/AdminBookingsPage';
import AdminSettingsPage from './admin/AdminSettingsPage';
import QRCodePage from './QRCodePage';

export default function App() {
    return (
        <>
            <ScrollToTop />
            <Routes>
                <Route element={<AppLayout />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/booking" element={<BookingPage />} />
                    <Route path="/status" element={<StatusPage />} />
                    <Route path="/qrcode" element={<QRCodePage />} />
                    <Route path="/admin/login" element={<AdminLoginPage />} />

                    <Route element={<ProtectedRoute />}>
                        <Route path="/admin/bookings" element={<AdminBookingsPage />} />
                        <Route path="/admin/settings" element={<AdminSettingsPage />} />
                    </Route>
                </Route>

                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </>
    );
}