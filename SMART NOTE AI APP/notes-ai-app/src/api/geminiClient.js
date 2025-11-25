import axios from 'axios';

const GEMINI_API_URL = process.env.GEMINI_API_URL;

export const sendQueryToGemini = async (query) => {
    try {
        const response = await axios.post(`${GEMINI_API_URL}/query`, { query });
        return response.data;
    } catch (error) {
        console.error('Error sending query to Gemini AI:', error);
        throw error;
    }
};

export const uploadNotesToGemini = async (notes) => {
    try {
        const response = await axios.post(`${GEMINI_API_URL}/upload`, { notes });
        return response.data;
    } catch (error) {
        console.error('Error uploading notes to Gemini AI:', error);
        throw error;
    }
};