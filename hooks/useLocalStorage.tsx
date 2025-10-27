export const useLocalStorage = () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const set = (key: string, value: any) => {
        localStorage.setItem(key, JSON.stringify(value));
    };

    const get = (key: string) => {
        const value = localStorage.getItem(key);
        if (!value) return undefined;
        return JSON.parse(value);
    };

    const remove = (key: string) => {
        localStorage.removeItem(key);
    };

    return { get, set, remove };
};
