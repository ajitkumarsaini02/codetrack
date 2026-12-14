export const TOKEN_KEY = "codetrack_token";
export const USER_KEY = "codetrack_user";

export const getStoredToken = () => localStorage.getItem(TOKEN_KEY);

export const getStoredUser = () => {
  const saved = localStorage.getItem(USER_KEY);
  try {
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

export const saveAuthSession = (authToken, userData) => {
  localStorage.setItem(TOKEN_KEY, authToken);
  localStorage.setItem(USER_KEY, JSON.stringify(userData));
};

export const saveUserSnapshot = (userData) => {
  localStorage.setItem(USER_KEY, JSON.stringify(userData));
};

export const clearAuthSession = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};
