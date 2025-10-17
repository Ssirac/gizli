const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Mesajları yaddaşda saxla (istəsəniz verilənlər bazası əlavə edə bilərsiniz)
let messages = [];

// Bütün mesajları götür
app.get('/api/messages', (req, res) => {
    res.json(messages);
});

// Yeni mesaj əlavə et
app.post('/api/messages', (req, res) => {
    const { text } = req.body;
    
    if (!text || text.trim() === '') {
        return res.status(400).json({ error: 'Mesaj boş ola bilməz' });
    }

    const message = {
        id: Date.now(),
        text: text.trim(),
        timestamp: new Date().toLocaleString('az-AZ', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    };

    messages.unshift(message);
    
    // Maksimum 100 mesaj saxla
    if (messages.length > 100) {
        messages = messages.slice(0, 100);
    }

    res.json(message);
});

// Mesajı sil (admin üçün)
app.delete('/api/messages/:id', (req, res) => {
    const id = parseInt(req.params.id);
    messages = messages.filter(msg => msg.id !== id);
    res.json({ success: true });
});

app.listen(PORT, () => {
    console.log(`Server http://localhost:${PORT} ünvanında işləyir`);
});