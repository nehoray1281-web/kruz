// Backend API עבור קרוז
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Composio API endpoints - כאן נחבר לשירותים האמיתיים
const COMPOSIO_API_BASE = 'https://api.composio.dev/v1';

// צ'אט עם Gemini
app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;

        // קריאה ל-Gemini דרך Composio
        const response = await fetch(`${COMPOSIO_API_BASE}/tools/GEMINI_GENERATE_CONTENT/execute`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-API-Key': process.env.COMPOSIO_API_KEY
            },
            body: JSON.stringify({
                prompt: message,
                model: 'gemini-2.5-flash'
            })
        });

        const result = await response.json();
        res.json({ reply: result.data.content });

    } catch (error) {
        console.error('Chat error:', error);
        res.status(500).json({ error: 'שגיאה ביצירת התשובה' });
    }
});

// יצירת תמונות עם Gemini
app.post('/api/generate-image', async (req, res) => {
    try {
        const { prompt } = req.body;

        // קריאה ל-Gemini Image דרך Composio
        const response = await fetch(`${COMPOSIO_API_BASE}/tools/GEMINI_GENERATE_IMAGE/execute`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-API-Key': process.env.COMPOSIO_API_KEY
            },
            body: JSON.stringify({
                prompt: prompt,
                model: 'gemini-3-pro-image-preview',
                aspect_ratio: '16:9'
            })
        });

        const result = await response.json();
        res.json({ imageUrl: result.data.image.s3url });

    } catch (error) {
        console.error('Image generation error:', error);
        res.status(500).json({ error: 'שגיאה ביצירת התמונה' });
    }
});

// יצירת סרטונים עם Veo
app.post('/api/generate-video', async (req, res) => {
    try {
        const { prompt, duration, aspect_ratio } = req.body;

        // התחלת יצירת סרטון
        const startResponse = await fetch(`${COMPOSIO_API_BASE}/tools/GEMINI_GENERATE_VIDEOS/execute`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-API-Key': process.env.COMPOSIO_API_KEY
            },
            body: JSON.stringify({
                prompt: prompt,
                model: 'veo-3.0-generate-001',
                duration_seconds: parseInt(duration),
                aspect_ratio: aspect_ratio
            })
        });

        const startResult = await startResponse.json();
        const operationName = startResult.data.operation_name;

        // המתנה לסיום
        const waitResponse = await fetch(`${COMPOSIO_API_BASE}/tools/GEMINI_WAIT_FOR_VIDEO/execute`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-API-Key': process.env.COMPOSIO_API_KEY
            },
            body: JSON.stringify({
                operation_name: operationName
            })
        });

        const waitResult = await waitResponse.json();
        res.json({ videoUrl: waitResult.data.video_file.s3url });

    } catch (error) {
        console.error('Video generation error:', error);
        res.status(500).json({ error: 'שגיאה ביצירת הסרטון' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 קרוז רץ על פורט ${PORT}`);
});