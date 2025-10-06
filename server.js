import express from 'express';
import OpenAI from 'openai';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const PORT = process.env.port || 3000;
const API_KEY = process.env.OPENAI_API_KEY;

const client = new OpenAI({
    apiKey: API_KEY
});


const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World from server!');
}); 

app.post('/translate', async (req, res) => {
    const { text, targetLanguage } = req.body;
    console.log(text, targetLanguage);
    if (!text || !targetLanguage) {
        return res.status(400).send('Missing text or targetLanguage query parameters.');
    }
    try {
        const response = await client.chat.completions.create({
            model: 'gpt-5-mini',
            messages: [
                { role: 'system', content: 'You are a helpful assistant that translates text.' },
                { role: 'user', content: `Translate the following text to ${targetLanguage}: ${text}` }
            ]
        });
        const translatedText = response.choices[0].message.content;
        res.json({ translatedText });
    } catch (error) {
        console.error('Error during translation:', error);
        res.status(500).send('Error during translation.');
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});