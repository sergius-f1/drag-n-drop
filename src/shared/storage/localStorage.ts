export const storage = {
  set<T>(key: string, value: T) {
    localStorage.setItem(key, JSON.stringify(value));
  },

  get<T>(key: string, fallback: T): T {
    const data = localStorage.getItem(key);

    if (!data) {
      return fallback;
    }

    try {
      return JSON.parse(data) as T;
    } catch {
      return fallback;
    }
  },

  remove(key: string) {
    localStorage.removeItem(key);
  },
};
