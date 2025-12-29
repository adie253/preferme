import usersData from '../data/users.json';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const userService = {
    getCurrentUser: async () => {
        // Mocking the current user as "u1" (Sarah Jenkins)
        return Promise.resolve(usersData.find(u => u.id === 'u1'));
    },

    getUserById: async (id) => {
        await delay(300);
        return usersData.find(u => u.id === id);
    },

    getAllUsers: async () => {
        await delay(600);
        return usersData;
    }
};
