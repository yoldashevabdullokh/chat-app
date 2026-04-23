const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Foydalanuvchini ro'yxatdan o'tkazish
router.post('/register', async (req, res) => {
    try {
        const { username } = req.body;
        let user = await User.findOne({ username });
        if (!user) {
            user = new User({ username });
            await user.save();
        }
        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({ message: 'Ro\'yxatdan o\'tishda xatolik (Error during registration)', error: error.message });
    }
});

// Barcha foydalanuvchilarni olish
router.get('/', async (req, res) => {
    try {
        const users = await User.find({});
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: 'Foydalanuvchilarni olishda xatolik (Error fetching users)', error: error.message });
    }
});

module.exports = router;
