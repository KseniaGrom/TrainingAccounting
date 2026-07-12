/**
 * Парсит дату в формате ДД.ММ.ГГГГ в объект Date
 */
export function parseDate(dateStr) {
    const parts = dateStr.split('.');
    if (parts.length !== 3) return null;
    const day = parseInt(parts[0]);
    const month = parseInt(parts[1]) - 1;
    const year = parseInt(parts[2]);
    const date = new Date(year, month, day);
    if (date.getFullYear() !== year || 
        date.getMonth() !== month || 
        date.getDate() !== day) {
        return null;
    }
    return date;
}

/**
 * Форматирует Date в ДД.ММ.ГГГГ
 */
export function formatDate(date) {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
}

/**
 * Сортирует массив записей по дате (от новых к старым)
 */
export function sortStepsByDate(steps) {
    return [...steps].sort((a, b) => {
        const dateA = parseDate(a.date);
        const dateB = parseDate(b.date);
        if (!dateA || !dateB) return 0;
        return dateB - dateA; // новые → первые
    });
}

/**
 * Суммирует километры по одинаковым датам
 */
export function sumStepsByDate(steps) {
    const map = new Map();
    steps.forEach(step => {
        const existing = map.get(step.date);
        if (existing) {
            map.set(step.date, existing + step.km);
        } else {
            map.set(step.date, step.km);
        }
    });
    const result = [];
    for (const [date, km] of map.entries()) {
        result.push({ date, km });
    }
    return result;
}