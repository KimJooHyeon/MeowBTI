const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const app = express();
const PORT = 3000;

// Initialize Supabase Client (Server-side)
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);

app.use(cors());
app.use(express.json());

// Endpoint to save analysis results securely
app.post('/save-result', async (req, res) => {
    try {
        const { data, answers } = req.body;
        console.log("Saving result to Supabase...");

        const { error } = await supabase.from('personality_reports').insert([{
            archetype_title: data.breed_title || data.archetype_info?.title,
            archetype_persona: data.one_line_persona || data.archetype_info?.persona,
            main_scores: data.main_scores,
            sub_scores_analysis: data.sub_scores,
            strengths: data.compatibility ? [data.compatibility.good] : data.strengths_and_opportunities?.strengths,
            opportunities: data.compatibility ? [data.compatibility.bad] : data.strengths_and_opportunities?.opportunities,
            user_answers: answers
        }]);

        if (error) throw error;

        console.log("Data saved successfully!");
        res.status(200).json({ success: true });
    } catch (err) {
        console.error("Supabase Save Error:", err);
        res.status(500).json({ error: err.message });
    }
});

app.post('/analyze', async (req, res) => {
    try {
        console.log('Incoming Request Body:', JSON.stringify(req.body, null, 2));

        // Direct proxy to Chat Completions API
        const response = await axios.post('https://api.openai.com/v1/chat/completions', req.body, {
            headers: {
                'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
                'Content-Type': 'application/json'
            }
        });

        // Log success but keep it clean
        console.log(`Success with model: ${req.body.model}`);
        res.json(response.data);

    } catch (error) {
        console.error('Proxy Error:', error.response?.data || error.message);
        if (error.response) {
            console.error('Response Data:', error.response.data);
            res.status(error.response.status).json(error.response.data);
        } else {
            res.status(500).json({ error: { message: error.message } });
        }
    }
});

app.listen(PORT, () => {
    console.log(`Proxy server running on http://localhost:${PORT}`);
});
