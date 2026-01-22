import './Loading.css';

export const Loading = ({ size = 'md', text = '' }) => {
    const sizeClass = {
        sm: 'spinner-sm',
        md: 'spinner-md',
        lg: 'spinner-lg',
    }[size];

    return (
        <div className="loading-container">
            <div className={`spinner ${sizeClass}`}></div>
            {text && <p className="loading-text">{text}</p>}
        </div>
    );
};
