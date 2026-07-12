import React from 'react';
import './StepRow.css';

function StepRow({ step, onDelete }) {
    const { date, km } = step;

    const handleDelete = () => {
        if (window.confirm(`Удалить запись за ${date}?`)) {
            onDelete(date);
        }
    };

    return (
        <div className="step-row">
            <span className="col-date">{date}</span>
            <span className="col-km">{km.toFixed(1)}</span>
            <button 
                className="delete-btn" 
                onClick={handleDelete}
                aria-label="Удалить"
            >
                ✘
            </button>
        </div>
    );
}

export default StepRow;