import referencesData from '../data/references.json';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const referenceService = {
    getReferencesForUser: async (userId) => {
        return Promise.resolve(referencesData.filter(r => r.toUserId === userId));
    },

    getReferencesByUser: async (userId) => {
        await delay(600);
        return referencesData.filter(r => r.fromUserId === userId);
    },

    createReference: async (reference) => {
        await delay(800);
        console.log('Mock creating reference:', reference);
        return { ...reference, id: `r${Date.now()}` };
    }
};
