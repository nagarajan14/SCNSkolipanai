import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { OrderProvider } from './contexts/OrderContext';
import { ProductProvider } from './contexts/ProductContext';

import Layout from './components/Layout';
import Home from './pages/Home';
import Auth from './pages/Auth';
import Checkout from './pages/Checkout';
import Admin from './pages/Admin';
import Orders from './pages/Orders';

function App() {
    return (
        <ThemeProvider>
            <AuthProvider>
                <ProductProvider>
                    <OrderProvider>
                        <CartProvider>
                            <BrowserRouter>
                                <Routes>
                                    <Route path="/" element={<Layout />}>
                                        <Route index element={<Home />} />
                                        <Route path="login" element={<Auth defaultTab="login" />} />
                                        <Route path="cart" element={<Navigate to="/checkout" replace />} />
                                        <Route path="checkout" element={<Checkout />} />
                                        <Route path="admin" element={<Admin />} />
                                        <Route path="orders" element={<Orders />} />
                                    </Route>
                                </Routes>
                            </BrowserRouter>
                        </CartProvider>
                    </OrderProvider>
                </ProductProvider>
            </AuthProvider>
        </ThemeProvider>
    );
}

export default App;
