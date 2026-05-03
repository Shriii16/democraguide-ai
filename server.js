const express = require('express');
const path = require('path');
const { GoogleGenAI } = require('@google/genai');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 8080;

// Initialize the Google Gen AI client if the API key is available
let ai;
if (process.env.GEMINI_API_KEY) {
    try {
        ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    } catch (e) {
        console.error("Failed to initialize GoogleGenAI:", e);
    }
}

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, '/')));

// API endpoint for AI Chat
app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;
        
        if (!message) {
            return res.status(400).json({ error: "Message is required" });
        }

        if (!ai) {
            // Fallback response if no API key is provided
            return res.json({ 
                reply: "AI Assistance is currently in offline mode. To enable real AI responses, please configure the GEMINI_API_KEY environment variable in Google Cloud Run."
            });
        }

        const systemPrompt = "You are DemocraGuide, a helpful, beginner-friendly assistant explaining the election process. Keep your answers concise, structured, and easy to understand. Focus on voter registration, candidate nomination, campaigning, voting, and result counting.";
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `${systemPrompt}\n\nUser: ${message}`,
        });
        
        res.json({ reply: response.text });
        
    } catch (error) {
        console.error('Error calling AI API:', error);
        res.status(500).json({ error: 'Failed to communicate with AI service.' });
    }
});

// Serve the main HTML file for all other routes
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
    console.log(`DemocraGuide server running on port ${port}`);
});
