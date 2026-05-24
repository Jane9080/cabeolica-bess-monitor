require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('src/public'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'src/public', 'index.html'));
});

app.get('/health', (req, res) => {
    res.json({ status: 'online', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
    console.log(`🔋 Cabeolica BESS Monitor rodando na porta ${PORT}`);
});

const { getLatestMeasurements, getSOHHistory, getVIHistory } = require('./src/database/supabase');

app.get('/api/measurements/latest', async (req, res) => {
    try {
        const data = await getLatestMeasurements();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/measurements/soh-history', async (req, res) => {
    try {
        const data = await getSOHHistory();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/measurements/vi-history', async (req, res) => {
    try {
        const data = await getVIHistory();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});