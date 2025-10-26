import { User } from "@/types/user";

const STORAGE_KEY = "local_users";

// Get all users from localStorage
export const getLocalUsers = (): User[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Error reading from localStorage:", error);
    return [];
  }
};

// Add a new user to localStorage
export const addLocalUser = (user: User): void => {
  try {
    const users = getLocalUsers();
    users.unshift(user); // Add to beginning so it shows first
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  } catch (error) {
    console.error("Error saving to localStorage:", error);
  }
};

// Clear all local users (useful for testing)
export const clearLocalUsers = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};
