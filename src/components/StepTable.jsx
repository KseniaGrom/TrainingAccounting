import React from 'react';
import StepRow from './StepRow';
import './StepTable.css';

function StepTable({ steps, onDelete }) {
    return (
        <div className="table-wrapper">
            <div className="table-header">
                <span className="col-date">Дата (ДД.ММ.ГГ)</span>
                <span className="col-km">Пройдено км</span>
                <span className="col-action">Действия</span>
            </div>
            <div className="table-body">
                {steps.map((step, index) => (
                    <StepRow 
                        key={`${step.date}-${index}`} 
                        step={step} 
                        onDelete={onDelete}
                    />
                ))}
            </div>
        </div>
    );
}

export default StepTable;