export const formatCurrency = (quantity: number) => {
    return new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: 'MXN',
    }).format(quantity);
};

export const formatDateToAPI = (date: Date) => {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear().toString();

    return `${year}-${month}-${day}`;
}

export const formatDate = (date: Date) => {
    return date.toLocaleDateString('es-MX', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        dateStyle: 'long'
    });
}

export const formatTime = (time: string) => {
    return time.split(':')[0] + ':00'
}
