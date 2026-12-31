
export function formatDate(value) {
    if (!value) return '';

    // MySQL dates often use "YYYY-MM-DD HH:mm:ss".
    const date = new Date(value.replace?.(' ', 'T') ?? value);

    if (Number.isNaN(date.getTime())) return '';

    return date.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
}
