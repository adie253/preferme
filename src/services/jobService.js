import jobsData from '../data/jobs.json';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const jobService = {
    getAllJobs: async () => {
        await delay(700);
        return jobsData;
    },

    getJobById: async (id) => {
        await delay(400);
        return jobsData.find(j => j.id === id);
    },

    getJobsPostedByUser: async (userId) => {
        return Promise.resolve(jobs.filter(j => j.postedBy === userId));
    }
};
