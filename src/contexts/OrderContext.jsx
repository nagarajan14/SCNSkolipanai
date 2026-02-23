import { createContext, useState, useEffect, useContext } from 'react';

const OrderContext = createContext();

export function OrderProvider({ children }) {
    // Load existing orders and notifications from local storage, or initialize empty
    const [orders, setOrders] = useState(() => {
        const saved = localStorage.getItem('orders');
        return saved ? JSON.parse(saved) : [];
    });

    const [notifications, setNotifications] = useState(() => {
        const saved = localStorage.getItem('notifications');
        return saved ? JSON.parse(saved) : [];
    });

    // Save to local storage whenever state changes to persist across reloads
    useEffect(() => {
        localStorage.setItem('orders', JSON.stringify(orders));
    }, [orders]);

    useEffect(() => {
        localStorage.setItem('notifications', JSON.stringify(notifications));
    }, [notifications]);

    // Customer places an order
    const placeOrder = (orderDetails) => {
        const newOrder = {
            id: Date.now(),
            ...orderDetails,
            status: 'pending', // pending, confirmed, delivered, cancelled
            date: new Date().toISOString()
        };
        setOrders([newOrder, ...orders]);

        // Notify admin (mock notification simply exists in the order queue)
        return newOrder.id;
    };

    // Admin updates order status Action
    const updateOrderStatus = (orderId, newStatus) => {
        setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));

        // Find the order to notify the specific customer
        const order = orders.find(o => o.id === orderId);
        if (order) {
            const newNotification = {
                id: Date.now(),
                userId: order.userId, // We'll keep this simple - in a real app, bind to AuthContext User ID
                message: `Your order #${orderId} is now ${newStatus}.`,
                read: false,
                date: new Date().toISOString()
            };
            setNotifications([newNotification, ...notifications]);
        }
    };

    // Customer marks notification as read
    const markAllRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    };

    // Customer fetching their own order history
    const getUserOrders = (userId) => {
        return orders.filter(o => o.userId === userId).sort((a, b) => new Date(b.date) - new Date(a.date));
    };

    return (
        <OrderContext.Provider value={{ orders, notifications, placeOrder, updateOrderStatus, markAllRead, getUserOrders }}>
            {children}
        </OrderContext.Provider>
    );
}

export const useOrder = () => useContext(OrderContext);
