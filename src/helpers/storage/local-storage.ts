export const getLocalToken = () => {
    return JSON.parse(localStorage.getItem('hegar.user') ?? '{}')?.accessToken;
}

export const setLocalUser = (value: object | string | null | undefined) => {
    if (value === undefined) return;
    if (value === null) return;
    if (value === '') return;
    localStorage.setItem('hegar.user', JSON.stringify(value));
}

export const getLocalUser = () => {
    return JSON.parse(localStorage.getItem('hegar.user') ?? '{}').user;
}

export const clearLocal = () => {
    localStorage.clear();
}

export const setLocalLanguage = (value: object | string | null | undefined) => {
    if (value === undefined) return;
    if (value === null) return;
    if (value === '') return;
    localStorage.setItem('hegar.language', JSON.stringify(value));
}

export const getLocalLanguage = () => {
    if (!localStorage.getItem('hegar.language')) return { display: 'English', key: 'en' };
    return JSON.parse(localStorage.getItem('hegar.language') ?? "{}");
}