import { useState, useEffect } from 'react';
import './Toast.css';

let toastId = 0;
let toastListeners = [];

export const showToast = (message, type = 'info', duration = 3000) => {
    const id = toastId++;
    const toast = { id, message, type, duration };
    toastListeners.forEach(listener => listener(toast));
};

export const Toast = () => {
    const [toasts, setToasts] = useState([]);

    useEffect(() => {
        const listener = (toast) => {
            setToasts(prev => [...prev, toast]);

            setTimeout(() => {
                setToasts(prev => prev.filter(t => t.id !== toast.id));
            }, toast.duration);
        };

        toastListeners.push(listener);

        return () => {
            toastListeners = toastListeners.filter(l => l !== listener);
        };
    }, []);

    return (
        <div className="toast-container">
            {toasts.map(toast => (
                <div key={toast.id} className={`toast toast-${toast.type}`}>
                    {toast.message}
                </div>
            ))}
        </div>
    );
};
