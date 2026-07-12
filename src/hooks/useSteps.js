import { useState, useEffect } from 'react';
import { parseDate, formatDate, sortStepsByDate, sumStepsByDate } from '../utils/dateUtils';

const STORAGE_KEY = 'steps_data';

function useSteps() {
    const [steps, setSteps] = useState([]);

    // загрузка из localStorage при монтировании
    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    setSteps(parsed);
                } else {
                    // начальные данные если нет сохранённых
                    setSteps(getInitialData());
                }
            } catch {
                setSteps(getInitialData());
            }
        } else {
            setSteps(getInitialData());
        }
    }, []);

    // сохранение при изменении
    useEffect(() => {
        if (steps.length > 0) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(steps));
        } else {
            localStorage.removeItem(STORAGE_KEY);
        }
    }, [steps]);

    const addStep = (dateStr, km) => {
        // обновляем состояние: суммируем по дате и сортируем
        setSteps(prev => {
            // добавляем новую запись
            const newEntry = { date: dateStr, km };
            const all = [...prev, newEntry];
            // суммируем по дате
            const summed = sumStepsByDate(all);
            // сортируем по дате (новые → в начало)
            const sorted = sortStepsByDate(summed);
            return sorted;
        });
    };

    const deleteStep = (dateStr) => {
        setSteps(prev => {
            const filtered = prev.filter(step => step.date !== dateStr);
            // после удаления сортируем заново (на всякий случай)
            return sortStepsByDate(filtered);
        });
    };

    return { steps, addStep, deleteStep };
}

// начальные данные (как в примере)
function getInitialData() {
    return [
        { date: '20.07.2019', km: 5.7 },
        { date: '19.07.2019', km: 14.2 },
        { date: '18.07.2019', km: 3.4 },
    ];
}

export default useSteps;