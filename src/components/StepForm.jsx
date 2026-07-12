import React, { useState } from 'react';
import './StepForm.css';

function StepForm({ onAdd }) {
    const [date, setDate] = useState('');
    const [km, setKm] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        // валидация
        if (!date || !km) {
            setError('Заполните оба поля');
            return;
        }

        const kmNumber = parseFloat(km.replace(',', '.'));
        if (isNaN(kmNumber) || kmNumber <= 0) {
            setError('Километры должны быть положительным числом');
            return;
        }

        // формат ДД.ММ.ГГГГ → проверка
        const dateParts = date.split('.');
        if (dateParts.length !== 3) {
            setError('Используйте формат ДД.ММ.ГГГГ');
            return;
        }

        const day = parseInt(dateParts[0]);
        const month = parseInt(dateParts[1]) - 1;
        const year = parseInt(dateParts[2]);
        const parsedDate = new Date(year, month, day);

        if (parsedDate.getFullYear() !== year || 
            parsedDate.getMonth() !== month || 
            parsedDate.getDate() !== day) {
            setError('Некорректная дата');
            return;
        }

        setError('');
        onAdd(date, kmNumber);
        setDate('');
        setKm('');
    };

    return (
        <form className="step-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="date">Дата (ДД.ММ.ГГГГ)</label>
                <input
                    id="date"
                    type="text"
                    placeholder="Дата"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label htmlFor="km">Пройдено км</label>
                <input
                    id="km"
                    type="text"
                    placeholder="0.0"
                    value={km}
                    onChange={(e) => setKm(e.target.value)}
                />
            </div>

            <button type="submit" className="add-btn">ОК</button>

            {error && <div className="form-error">{error}</div>}
        </form>
    );
}

export default StepForm;