const express = require('express');
const cors = require('cors');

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

// Endpoint removed. AI Logic is now client-side static.

app.listen(PORT, () => {
    console.log(`Proxy server running on http://localhost:${PORT}`);
});
