// Login details kept for this browser tab only.
const keys = { token: 'ltk', name: 'name', role: 'role' };

export const getToken = () => sessionStorage.getItem(keys.token);
export const getName = () => sessionStorage.getItem(keys.name);
export const getRole = () => sessionStorage.getItem(keys.role);

export function startSession(token, user) {
    sessionStorage.setItem(keys.token, token);
    sessionStorage.setItem(keys.name, user.name);
    sessionStorage.setItem(keys.role, user.role);
}

export function endSession() {
    Object.values(keys).forEach((key) => sessionStorage.removeItem(key));
}
