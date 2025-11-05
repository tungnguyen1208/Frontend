import axios from 'axios';

const API_URL = 'https://api.example.com/chat'; // Replace with your actual API endpoint

export const sendMessage = async (message: string) => {
    try {
        const response = await axios.post(API_URL, { message });
        return response.data;
    } catch (error) {
        console.error('Error sending message:', error);
        throw error;
    }
};

export const getTrafficLaws = async () => {
    try {
        const response = await axios.get(`${API_URL}/traffic-laws`);
        return response.data;
    } catch (error) {
        console.error('Error fetching traffic laws:', error);
        throw error;
    }
};