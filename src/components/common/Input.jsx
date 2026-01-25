import { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import './Input.css';

export const Input = ({
    label,
    error,
    className = '',
    type = 'text',
    ...props
}) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div className={`input-wrapper ${className}`}>
            {label && <label className="input-label">{label}</label>}
            <div className="input-field-container">
                <input
                    className={`input ${isPassword ? 'input-password' : ''} ${error ? 'input-invalid' : ''}`}
                    type={inputType}
                    {...props}
                />
                {isPassword && (
                    <button
                        type="button"
                        className="password-toggle-btn"
                        onClick={togglePasswordVisibility}
                        tabIndex="-1"
                    >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                )}
            </div>
            {error && <span className="input-error">{error}</span>}
        </div>
    );
};
