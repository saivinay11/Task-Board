export const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    }).format(date);
};

export const formatTime = (date: Date): string => {
    return new Intl.DateTimeFormat('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
    }).format(date);
};

export const formatPriority = (priority: 'Critical' | 'High' | 'Medium' | 'Low'): string => {
    switch (priority) {
        case 'Critical':
            return 'text-red-600 font-bold';
        case 'High':
            return 'text-orange-600 font-semibold';
        case 'Medium':
            return 'text-amber-600';
        case 'Low':
            return 'text-teal-600';
        default:
            return '';
    }
};

export const formatDueDate = (dueDate: Date): string => {
    const now = new Date();
    const timeDiff = dueDate.getTime() - now.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));

    if (daysDiff < 0) {
        return 'Overdue';
    } else if (daysDiff === 0) {
        return 'Due Today';
    } else if (daysDiff < 3) {
        return 'Due Soon';
    } else {
        return `Due in ${daysDiff} days`;
    }
};