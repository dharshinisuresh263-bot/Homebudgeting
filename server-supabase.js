const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

// Supabase Configuration
// =====================================================
const SUPABASE_URL = 'https://lssnmkekjuzrrtsxkyec.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxzc25ta2VranV6cnJ0c3hreWVjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI3NzU5NDgsImV4cCI6MjA4ODM1MTk0OH0.h2XhQZ4hjNUBjuivXGGvXch3UVibfLwttTg1X0f27p8';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const app = express();
const PORT = 3000;
const JWT_SECRET = 'smart-shopping-secret-key-2026';

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Route for dashboard
app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

// ==================== SHOPPING PLATFORMS (Indian) ====================
const shoppingPlatforms = {
    amazon: { name: 'Amazon India', logo: '🛒', baseUrl: 'https://www.amazon.in', deliveryDays: 2 },
    flipkart: { name: 'Flipkart', logo: '🛍️', baseUrl: 'https://www.flipkart.com', deliveryDays: 2 },
    bigbasket: { name: 'BigBasket', logo: '🧺', baseUrl: 'https://www.bigbasket.com', deliveryDays: 1 },
    jiomart: { name: 'JioMart', logo: '🏪', baseUrl: 'https://www.jiomart.com', deliveryDays: 1 },
    dmart: { name: 'DMart Ready', logo: '📦', baseUrl: 'https://www.dmart.in', deliveryDays: 1 },
    blinkit: { name: 'Blinkit', logo: '⚡', baseUrl: 'https://www.blinkit.com', deliveryDays: 0 }
};

// ==================== PRODUCT DATABASE (Prices in INR) ====================
const productDatabase = {
    // DAIRY & EGGS
    'milk': [
        { platform: 'amazon', name: 'Amul Taaza Toned Milk 1L', price: 58, rating: 4.5, inStock: true, brand: 'Amul', category: 'dairy', shelfLife: 7, unit: '1L' },
        { platform: 'flipkart', name: 'Mother Dairy Full Cream 1L', price: 66, rating: 4.3, inStock: true, brand: 'Mother Dairy', category: 'dairy', shelfLife: 7, unit: '1L' },
        { platform: 'bigbasket', name: 'Nandini Goodlife Toned Milk 1L', price: 52, rating: 4.4, inStock: true, brand: 'Nandini', category: 'dairy', shelfLife: 7, unit: '1L' },
        { platform: 'jiomart', name: 'Amul Gold Full Cream 1L', price: 68, rating: 4.6, inStock: true, brand: 'Amul', category: 'dairy', shelfLife: 7, unit: '1L' },
        { platform: 'dmart', name: 'DMart Toned Milk 1L', price: 48, rating: 4.2, inStock: true, brand: 'DMart', category: 'dairy', shelfLife: 7, unit: '1L' },
        { platform: 'blinkit', name: 'Amul Taaza 1L', price: 60, rating: 4.5, inStock: true, brand: 'Amul', category: 'dairy', shelfLife: 7, unit: '1L' }
    ],
    'eggs': [
        { platform: 'amazon', name: 'Farm Fresh Eggs (12 pcs)', price: 96, rating: 4.3, inStock: true, brand: 'Farm Fresh', category: 'dairy', shelfLife: 21, unit: '12 pcs' },
        { platform: 'bigbasket', name: 'Country Eggs (12 pcs)', price: 108, rating: 4.5, inStock: true, brand: 'Country', category: 'dairy', shelfLife: 21, unit: '12 pcs' },
        { platform: 'jiomart', name: 'White Eggs Pack of 12', price: 84, rating: 4.2, inStock: true, brand: 'Local', category: 'dairy', shelfLife: 21, unit: '12 pcs' },
        { platform: 'blinkit', name: 'Farm Eggs 12 pcs', price: 90, rating: 4.4, inStock: true, brand: 'Farm Fresh', category: 'dairy', shelfLife: 21, unit: '12 pcs' }
    ],
    'butter': [
        { platform: 'amazon', name: 'Amul Butter 500g', price: 270, rating: 4.7, inStock: true, brand: 'Amul', category: 'dairy', shelfLife: 90, unit: '500g' },
        { platform: 'flipkart', name: 'Amul Butter 500g', price: 265, rating: 4.6, inStock: true, brand: 'Amul', category: 'dairy', shelfLife: 90, unit: '500g' },
        { platform: 'bigbasket', name: 'Britannia Butter 500g', price: 280, rating: 4.5, inStock: true, brand: 'Britannia', category: 'dairy', shelfLife: 90, unit: '500g' },
        { platform: 'dmart', name: 'Amul Butter 500g', price: 255, rating: 4.7, inStock: true, brand: 'Amul', category: 'dairy', shelfLife: 90, unit: '500g' }
    ],
    'paneer': [
        { platform: 'amazon', name: 'Amul Fresh Paneer 200g', price: 90, rating: 4.4, inStock: true, brand: 'Amul', category: 'dairy', shelfLife: 7, unit: '200g' },
        { platform: 'bigbasket', name: 'Mother Dairy Paneer 200g', price: 85, rating: 4.3, inStock: true, brand: 'Mother Dairy', category: 'dairy', shelfLife: 7, unit: '200g' },
        { platform: 'blinkit', name: 'Fresh Paneer 200g', price: 95, rating: 4.5, inStock: true, brand: 'Blinkit', category: 'dairy', shelfLife: 7, unit: '200g' }
    ],
    'curd': [
        { platform: 'amazon', name: 'Amul Masti Dahi 400g', price: 35, rating: 4.4, inStock: true, brand: 'Amul', category: 'dairy', shelfLife: 14, unit: '400g' },
        { platform: 'bigbasket', name: 'Nestle A+ Dahi 400g', price: 40, rating: 4.5, inStock: true, brand: 'Nestle', category: 'dairy', shelfLife: 14, unit: '400g' },
        { platform: 'jiomart', name: 'Mother Dairy Dahi 400g', price: 32, rating: 4.3, inStock: true, brand: 'Mother Dairy', category: 'dairy', shelfLife: 14, unit: '400g' }
    ],

    // STAPLES
    'rice': [
        { platform: 'amazon', name: 'India Gate Basmati Rice 5kg', price: 580, rating: 4.6, inStock: true, brand: 'India Gate', category: 'staples', shelfLife: 365, unit: '5kg' },
        { platform: 'flipkart', name: 'Fortune Everyday Basmati 5kg', price: 520, rating: 4.4, inStock: true, brand: 'Fortune', category: 'staples', shelfLife: 365, unit: '5kg' },
        { platform: 'bigbasket', name: 'Daawat Rozana Basmati 5kg', price: 495, rating: 4.5, inStock: true, brand: 'Daawat', category: 'staples', shelfLife: 365, unit: '5kg' },
        { platform: 'jiomart', name: 'Kohinoor Super Basmati 5kg', price: 650, rating: 4.7, inStock: true, brand: 'Kohinoor', category: 'staples', shelfLife: 365, unit: '5kg' },
        { platform: 'dmart', name: 'DMart Basmati Rice 5kg', price: 450, rating: 4.3, inStock: true, brand: 'DMart', category: 'staples', shelfLife: 365, unit: '5kg' }
    ],
    'atta': [
        { platform: 'amazon', name: 'Aashirvaad Atta 10kg', price: 520, rating: 4.7, inStock: true, brand: 'Aashirvaad', category: 'staples', shelfLife: 180, unit: '10kg' },
        { platform: 'flipkart', name: 'Fortune Chakki Atta 10kg', price: 480, rating: 4.5, inStock: true, brand: 'Fortune', category: 'staples', shelfLife: 180, unit: '10kg' },
        { platform: 'bigbasket', name: 'Pillsbury Chakki Atta 10kg', price: 495, rating: 4.4, inStock: true, brand: 'Pillsbury', category: 'staples', shelfLife: 180, unit: '10kg' },
        { platform: 'jiomart', name: 'Aashirvaad Select Atta 10kg', price: 540, rating: 4.6, inStock: true, brand: 'Aashirvaad', category: 'staples', shelfLife: 180, unit: '10kg' },
        { platform: 'dmart', name: 'DMart Whole Wheat Atta 10kg', price: 420, rating: 4.3, inStock: true, brand: 'DMart', category: 'staples', shelfLife: 180, unit: '10kg' }
    ],
    'dal': [
        { platform: 'amazon', name: 'Tata Sampann Toor Dal 1kg', price: 165, rating: 4.5, inStock: true, brand: 'Tata', category: 'staples', shelfLife: 365, unit: '1kg' },
        { platform: 'flipkart', name: 'Fortune Arhar Dal 1kg', price: 155, rating: 4.4, inStock: true, brand: 'Fortune', category: 'staples', shelfLife: 365, unit: '1kg' },
        { platform: 'bigbasket', name: 'BB Popular Toor Dal 1kg', price: 145, rating: 4.3, inStock: true, brand: 'BB', category: 'staples', shelfLife: 365, unit: '1kg' },
        { platform: 'jiomart', name: 'Tata Sampann Moong Dal 1kg', price: 175, rating: 4.6, inStock: true, brand: 'Tata', category: 'staples', shelfLife: 365, unit: '1kg' },
        { platform: 'dmart', name: 'DMart Toor Dal 1kg', price: 135, rating: 4.2, inStock: true, brand: 'DMart', category: 'staples', shelfLife: 365, unit: '1kg' }
    ],
    'sugar': [
        { platform: 'amazon', name: 'Trust Classic Sugar 5kg', price: 245, rating: 4.4, inStock: true, brand: 'Trust', category: 'staples', shelfLife: 730, unit: '5kg' },
        { platform: 'bigbasket', name: 'BB Royal Sugar 5kg', price: 235, rating: 4.3, inStock: true, brand: 'BB', category: 'staples', shelfLife: 730, unit: '5kg' },
        { platform: 'jiomart', name: 'Uttam Sugar 5kg', price: 228, rating: 4.4, inStock: true, brand: 'Uttam', category: 'staples', shelfLife: 730, unit: '5kg' },
        { platform: 'dmart', name: 'DMart Sugar 5kg', price: 220, rating: 4.2, inStock: true, brand: 'DMart', category: 'staples', shelfLife: 730, unit: '5kg' }
    ],
    'salt': [
        { platform: 'amazon', name: 'Tata Salt 1kg', price: 28, rating: 4.6, inStock: true, brand: 'Tata', category: 'staples', shelfLife: 730, unit: '1kg' },
        { platform: 'bigbasket', name: 'Catch Salt 1kg', price: 25, rating: 4.4, inStock: true, brand: 'Catch', category: 'staples', shelfLife: 730, unit: '1kg' },
        { platform: 'jiomart', name: 'Tata Salt 1kg', price: 26, rating: 4.5, inStock: true, brand: 'Tata', category: 'staples', shelfLife: 730, unit: '1kg' },
        { platform: 'dmart', name: 'Tata Salt 1kg', price: 24, rating: 4.6, inStock: true, brand: 'Tata', category: 'staples', shelfLife: 730, unit: '1kg' }
    ],

    // COOKING ESSENTIALS
    'oil': [
        { platform: 'amazon', name: 'Fortune Sunflower Oil 5L', price: 750, rating: 4.5, inStock: true, brand: 'Fortune', category: 'cooking', shelfLife: 365, unit: '5L' },
        { platform: 'flipkart', name: 'Saffola Gold Oil 5L', price: 890, rating: 4.6, inStock: true, brand: 'Saffola', category: 'cooking', shelfLife: 365, unit: '5L' },
        { platform: 'bigbasket', name: 'Freedom Sunflower Oil 5L', price: 695, rating: 4.4, inStock: true, brand: 'Freedom', category: 'cooking', shelfLife: 365, unit: '5L' },
        { platform: 'jiomart', name: 'Fortune Sunflower Oil 5L', price: 720, rating: 4.5, inStock: true, brand: 'Fortune', category: 'cooking', shelfLife: 365, unit: '5L' },
        { platform: 'dmart', name: 'DMart Sunflower Oil 5L', price: 650, rating: 4.3, inStock: true, brand: 'DMart', category: 'cooking', shelfLife: 365, unit: '5L' }
    ],

    // BEVERAGES
    'tea': [
        { platform: 'amazon', name: 'Tata Tea Gold 1kg', price: 520, rating: 4.6, inStock: true, brand: 'Tata', category: 'beverages', shelfLife: 365, unit: '1kg' },
        { platform: 'flipkart', name: 'Red Label Tea 1kg', price: 480, rating: 4.5, inStock: true, brand: 'Brooke Bond', category: 'beverages', shelfLife: 365, unit: '1kg' },
        { platform: 'bigbasket', name: 'Taj Mahal Tea 1kg', price: 620, rating: 4.7, inStock: true, brand: 'Brooke Bond', category: 'beverages', shelfLife: 365, unit: '1kg' },
        { platform: 'jiomart', name: 'Tata Tea Premium 1kg', price: 450, rating: 4.4, inStock: true, brand: 'Tata', category: 'beverages', shelfLife: 365, unit: '1kg' }
    ],
    'coffee': [
        { platform: 'amazon', name: 'Nescafe Classic 200g', price: 420, rating: 4.5, inStock: true, brand: 'Nescafe', category: 'beverages', shelfLife: 365, unit: '200g' },
        { platform: 'bigbasket', name: 'Bru Instant Coffee 200g', price: 380, rating: 4.4, inStock: true, brand: 'Bru', category: 'beverages', shelfLife: 365, unit: '200g' },
        { platform: 'flipkart', name: 'Continental Speciale 200g', price: 450, rating: 4.6, inStock: true, brand: 'Continental', category: 'beverages', shelfLife: 365, unit: '200g' }
    ],
    'biscuits': [
        { platform: 'amazon', name: 'Parle-G Family Pack 799g', price: 75, rating: 4.5, inStock: true, brand: 'Parle', category: 'snacks', shelfLife: 180, unit: '799g' },
        { platform: 'bigbasket', name: 'Britannia Good Day 600g', price: 120, rating: 4.6, inStock: true, brand: 'Britannia', category: 'snacks', shelfLife: 180, unit: '600g' },
        { platform: 'jiomart', name: 'Sunfeast Moms Magic 600g', price: 95, rating: 4.4, inStock: true, brand: 'Sunfeast', category: 'snacks', shelfLife: 180, unit: '600g' }
    ],

    // CLEANING
    'detergent': [
        { platform: 'amazon', name: 'Surf Excel Easy Wash 4kg', price: 545, rating: 4.6, inStock: true, brand: 'Surf Excel', category: 'cleaning', shelfLife: 730, unit: '4kg' },
        { platform: 'flipkart', name: 'Ariel Matic 4kg', price: 820, rating: 4.7, inStock: true, brand: 'Ariel', category: 'cleaning', shelfLife: 730, unit: '4kg' },
        { platform: 'bigbasket', name: 'Tide Plus Double Power 4kg', price: 480, rating: 4.5, inStock: true, brand: 'Tide', category: 'cleaning', shelfLife: 730, unit: '4kg' },
        { platform: 'dmart', name: 'Surf Excel 4kg', price: 510, rating: 4.6, inStock: true, brand: 'Surf Excel', category: 'cleaning', shelfLife: 730, unit: '4kg' }
    ],
    'dishwash': [
        { platform: 'amazon', name: 'Vim Dishwash Bar 600g', price: 65, rating: 4.4, inStock: true, brand: 'Vim', category: 'cleaning', shelfLife: 730, unit: '600g' },
        { platform: 'bigbasket', name: 'Vim Gel 750ml', price: 135, rating: 4.5, inStock: true, brand: 'Vim', category: 'cleaning', shelfLife: 730, unit: '750ml' },
        { platform: 'jiomart', name: 'Pril Dishwash Liquid 750ml', price: 125, rating: 4.4, inStock: true, brand: 'Pril', category: 'cleaning', shelfLife: 730, unit: '750ml' }
    ],
    'soap': [
        { platform: 'amazon', name: 'Dettol Soap 125g x 4', price: 185, rating: 4.5, inStock: true, brand: 'Dettol', category: 'personal', shelfLife: 730, unit: '4 pcs' },
        { platform: 'bigbasket', name: 'Lifebuoy Total 10 125g x 4', price: 145, rating: 4.4, inStock: true, brand: 'Lifebuoy', category: 'personal', shelfLife: 730, unit: '4 pcs' },
        { platform: 'jiomart', name: 'Lux Beauty Soap 150g x 4', price: 175, rating: 4.3, inStock: true, brand: 'Lux', category: 'personal', shelfLife: 730, unit: '4 pcs' }
    ],

    // PERSONAL CARE
    'shampoo': [
        { platform: 'amazon', name: 'Head & Shoulders 650ml', price: 450, rating: 4.5, inStock: true, brand: 'Head & Shoulders', category: 'personal', shelfLife: 730, unit: '650ml' },
        { platform: 'flipkart', name: 'Dove Shampoo 650ml', price: 420, rating: 4.6, inStock: true, brand: 'Dove', category: 'personal', shelfLife: 730, unit: '650ml' },
        { platform: 'bigbasket', name: 'Clinic Plus 650ml', price: 320, rating: 4.3, inStock: true, brand: 'Clinic Plus', category: 'personal', shelfLife: 730, unit: '650ml' }
    ],
    'toothpaste': [
        { platform: 'amazon', name: 'Colgate MaxFresh 300g', price: 185, rating: 4.5, inStock: true, brand: 'Colgate', category: 'personal', shelfLife: 730, unit: '300g' },
        { platform: 'bigbasket', name: 'Pepsodent 300g', price: 145, rating: 4.4, inStock: true, brand: 'Pepsodent', category: 'personal', shelfLife: 730, unit: '300g' },
        { platform: 'jiomart', name: 'Sensodyne 150g', price: 220, rating: 4.6, inStock: true, brand: 'Sensodyne', category: 'personal', shelfLife: 730, unit: '150g' }
    ],

    // BREAD & BAKERY
    'bread': [
        { platform: 'amazon', name: 'Britannia White Bread 400g', price: 45, rating: 4.3, inStock: true, brand: 'Britannia', category: 'bakery', shelfLife: 5, unit: '400g' },
        { platform: 'bigbasket', name: 'Modern White Bread 400g', price: 40, rating: 4.2, inStock: true, brand: 'Modern', category: 'bakery', shelfLife: 5, unit: '400g' },
        { platform: 'blinkit', name: 'Harvest Gold Bread 400g', price: 48, rating: 4.4, inStock: true, brand: 'Harvest Gold', category: 'bakery', shelfLife: 5, unit: '400g' }
    ]
};

// ==================== CARD OFFERS DATABASE ====================
const cardOffers = {
    hdfc: [
        { platform: 'amazon', discount: 10, maxDiscount: 500, minPurchase: 2000, description: 'HDFC Card - 10% Instant Discount' },
        { platform: 'flipkart', discount: 10, maxDiscount: 750, minPurchase: 3000, description: 'HDFC Card - 10% Instant Discount' },
        { platform: 'bigbasket', discount: 15, maxDiscount: 300, minPurchase: 1500, description: 'HDFC Card - 15% Off on Groceries' }
    ],
    icici: [
        { platform: 'amazon', discount: 10, maxDiscount: 600, minPurchase: 2500, description: 'ICICI Card - 10% Cashback' },
        { platform: 'jiomart', discount: 12, maxDiscount: 400, minPurchase: 2000, description: 'ICICI Card - 12% Off' },
        { platform: 'blinkit', discount: 20, maxDiscount: 200, minPurchase: 500, description: 'ICICI Card - 20% Off on First Order' }
    ],
    sbi: [
        { platform: 'flipkart', discount: 10, maxDiscount: 1000, minPurchase: 5000, description: 'SBI Card - 10% Instant Discount' },
        { platform: 'bigbasket', discount: 10, maxDiscount: 250, minPurchase: 1200, description: 'SBI Card - 10% Off' },
        { platform: 'dmart', discount: 5, maxDiscount: 150, minPurchase: 1000, description: 'SBI Card - 5% Cashback' }
    ],
    axis: [
        { platform: 'amazon', discount: 5, maxDiscount: 300, minPurchase: 1500, description: 'Axis Card - 5% Cashback' },
        { platform: 'flipkart', discount: 5, maxDiscount: 500, minPurchase: 2500, description: 'Axis Card - 5% Instant Discount' },
        { platform: 'bigbasket', discount: 10, maxDiscount: 200, minPurchase: 1000, description: 'Axis Card - 10% Off' }
    ],
    kotak: [
        { platform: 'amazon', discount: 10, maxDiscount: 400, minPurchase: 2000, description: 'Kotak Card - 10% Instant Discount' },
        { platform: 'jiomart', discount: 15, maxDiscount: 350, minPurchase: 1500, description: 'Kotak Card - 15% Off' },
        { platform: 'blinkit', discount: 10, maxDiscount: 150, minPurchase: 600, description: 'Kotak Card - 10% Off' }
    ]
};

// ==================== FESTIVAL DATABASE ====================
const festivals = {
    diwali: {
        name: 'Diwali',
        month: 10,
        description: 'Festival of Lights - Major shopping season',
        essentialItems: ['sweets', 'dry fruits', 'diyas', 'candles', 'crackers', 'gifts', 'new clothes', 'decorations', 'pooja items', 'rangoli'],
        budgetMultiplier: 2.5
    },
    holi: {
        name: 'Holi',
        month: 3,
        description: 'Festival of Colors',
        essentialItems: ['colors', 'sweets', 'thandai', 'pichkari', 'balloons', 'white clothes', 'snacks', 'coconut oil'],
        budgetMultiplier: 1.5
    },
    eid: {
        name: 'Eid',
        month: 4,
        description: 'Festival of Breaking Fast',
        essentialItems: ['seviyan', 'dry fruits', 'meat', 'rice', 'spices', 'sweets', 'new clothes', 'perfumes', 'gifts'],
        budgetMultiplier: 2.0
    },
    christmas: {
        name: 'Christmas',
        month: 12,
        description: 'Festival of Joy and Giving',
        essentialItems: ['cake', 'wine', 'decorations', 'gifts', 'christmas tree', 'candles', 'chocolates', 'new clothes'],
        budgetMultiplier: 1.8
    },
    pongal: {
        name: 'Pongal',
        month: 1,
        description: 'South Indian Harvest Festival',
        essentialItems: ['rice', 'jaggery', 'sugarcane', 'turmeric', 'milk', 'banana', 'coconut', 'kolam powder'],
        budgetMultiplier: 1.5
    },
    navratri: {
        name: 'Navratri',
        month: 10,
        description: 'Nine Nights Festival',
        essentialItems: ['sarees', 'jewelry', 'pooja items', 'fasting foods', 'fruits', 'coconut', 'flowers', 'diyas'],
        budgetMultiplier: 1.8
    },
    onam: {
        name: 'Onam',
        month: 8,
        description: 'Kerala Harvest Festival',
        essentialItems: ['banana leaves', 'flowers', 'rice', 'coconut', 'vegetables', 'payasam ingredients', 'new clothes'],
        budgetMultiplier: 1.6
    }
};

// ==================== AUTHENTICATION MIDDLEWARE ====================
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    
    if (!token) return res.status(401).json({ error: 'Access denied' });
    
    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ error: 'Invalid token' });
        req.user = user;
        next();
    });
};

// ==================== AUTH ROUTES (SUPABASE) ====================
app.post('/api/signup', async (req, res) => {
    try {
        const { username, email, password, monthlyBudget, familySize } = req.body;
        console.log('Signup attempt for:', email);
        
        // Check if user exists (don't use .single() - it throws error when no rows)
        const { data: existingUsers, error: checkError } = await supabase
            .from('users')
            .select('email')
            .eq('email', email);
        
        if (checkError) {
            console.error('Check user error:', checkError);
            throw checkError;
        }
        
        if (existingUsers && existingUsers.length > 0) {
            console.log('Email already exists:', email);
            return res.status(400).json({ error: 'Email already exists' });
        }
        
        const hashedPassword = await bcrypt.hash(password, 10);
        console.log('Password hashed for:', email);
        
        // Insert new user
        const { data: newUser, error } = await supabase
            .from('users')
            .insert({
                username,
                email,
                password_hash: hashedPassword,
                monthly_budget: monthlyBudget || 10000,
                family_size: familySize || 2,
                cards: [],
                preferred_platforms: [],
                preferred_brands: [],
                dietary_restrictions: []
            })
            .select()
            .single();
        
        if (error) {
            console.error('Insert error:', error);
            throw error;
        }
        
        console.log('User created:', email);
        const token = jwt.sign({ id: newUser.id, email, username }, JWT_SECRET, { expiresIn: '7d' });
        res.json({ token, user: { username, email, monthlyBudget: newUser.monthly_budget } });
    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({ error: 'Signup failed' });
    }
});

app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        const { data: user, error } = await supabase
            .from('users')
            .select('*')
            .eq('email', email)
            .single();
        
        if (error || !user || !(await bcrypt.compare(password, user.password_hash))) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }
        
        const token = jwt.sign({ id: user.id, email, username: user.username }, JWT_SECRET, { expiresIn: '7d' });
        res.json({ 
            token, 
            user: { 
                username: user.username, 
                email, 
                monthlyBudget: user.monthly_budget,
                familySize: user.family_size,
                cards: user.cards || []
            } 
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Login failed' });
    }
});

// ==================== PROFILE ROUTES (SUPABASE) ====================
app.get('/api/profile', authenticateToken, async (req, res) => {
    try {
        const { data: user, error } = await supabase
            .from('users')
            .select('id, username, email, monthly_budget, family_size, cards, preferred_platforms, preferred_brands, dietary_restrictions, created_at')
            .eq('email', req.user.email)
            .single();
        
        if (error) throw error;
        
        res.json({
            username: user.username,
            email: user.email,
            monthlyBudget: user.monthly_budget,
            familySize: user.family_size,
            cards: user.cards || [],
            preferences: {
                preferredPlatforms: user.preferred_platforms || [],
                preferredBrands: user.preferred_brands || [],
                dietaryRestrictions: user.dietary_restrictions || []
            },
            createdAt: user.created_at
        });
    } catch (error) {
        console.error('Profile fetch error:', error);
        res.status(500).json({ error: 'Failed to fetch profile' });
    }
});

app.put('/api/profile', authenticateToken, async (req, res) => {
    try {
        const { monthlyBudget, familySize, cards, preferences } = req.body;
        
        const updateData = {};
        if (monthlyBudget) updateData.monthly_budget = monthlyBudget;
        if (familySize) updateData.family_size = familySize;
        if (cards) updateData.cards = cards;
        if (preferences) {
            if (preferences.preferredPlatforms) updateData.preferred_platforms = preferences.preferredPlatforms;
            if (preferences.preferredBrands) updateData.preferred_brands = preferences.preferredBrands;
            if (preferences.dietaryRestrictions) updateData.dietary_restrictions = preferences.dietaryRestrictions;
        }
        updateData.updated_at = new Date().toISOString();
        
        const { error } = await supabase
            .from('users')
            .update(updateData)
            .eq('email', req.user.email);
        
        if (error) throw error;
        
        res.json({ message: 'Profile updated' });
    } catch (error) {
        console.error('Profile update error:', error);
        res.status(500).json({ error: 'Failed to update profile' });
    }
});

// ==================== SEARCH & COMPARISON ROUTES ====================
app.post('/api/search', authenticateToken, (req, res) => {
    const { products, budget } = req.body;
    const productList = products.split(/[,\n]+/).map(p => p.trim().toLowerCase()).filter(p => p);
    
    const results = {};
    for (const product of productList) {
        const productResults = productDatabase[product] || [];
        const withinBudget = productResults.filter(p => p.inStock);
        const lowestPrice = withinBudget.length > 0 ? Math.min(...withinBudget.map(p => p.price)) : 0;
        
        results[product] = {
            totalFound: productResults.length,
            lowestPrice,
            products: productResults,
            withinBudget: withinBudget,
            overBudget: []
        };
    }
    
    let totalMinCost = 0;
    let itemsFound = 0;
    for (const [_, data] of Object.entries(results)) {
        if (data.totalFound > 0) {
            totalMinCost += data.lowestPrice;
            itemsFound++;
        }
    }
    
    res.json({
        results,
        summary: {
            totalMinCost,
            remaining: budget - totalMinCost,
            canAffordAll: totalMinCost <= budget,
            itemsFound
        }
    });
});

// ==================== CARD OFFERS ROUTE ====================
app.post('/api/card-offers', authenticateToken, (req, res) => {
    const { cartTotal, userCards } = req.body;
    const applicableOffers = [];
    
    for (const card of userCards) {
        const offers = cardOffers[card] || [];
        for (const offer of offers) {
            if (cartTotal >= offer.minPurchase) {
                const actualDiscount = Math.min(cartTotal * (offer.discount / 100), offer.maxDiscount);
                applicableOffers.push({
                    card: card.toUpperCase(),
                    platform: shoppingPlatforms[offer.platform]?.name || offer.platform,
                    discount: offer.discount,
                    maxDiscount: offer.maxDiscount,
                    minPurchase: offer.minPurchase,
                    actualDiscount: Math.round(actualDiscount),
                    description: offer.description
                });
            }
        }
    }
    
    applicableOffers.sort((a, b) => b.actualDiscount - a.actualDiscount);
    
    res.json({
        offers: applicableOffers,
        bestOffer: applicableOffers[0] || null
    });
});

// ==================== PURCHASE ROUTES (SUPABASE) ====================
app.post('/api/purchase', authenticateToken, async (req, res) => {
    try {
        const { items, totalAmount, platform } = req.body;
        
        // Get user ID
        const { data: user } = await supabase
            .from('users')
            .select('id')
            .eq('email', req.user.email)
            .single();
        
        // Insert purchase
        const { data: purchase, error: purchaseError } = await supabase
            .from('purchases')
            .insert({
                user_id: user.id,
                platform,
                total_amount: totalAmount
            })
            .select()
            .single();
        
        if (purchaseError) throw purchaseError;
        
        // Insert purchase items
        const purchaseItems = items.map(item => ({
            purchase_id: purchase.id,
            item_name: item.name,
            brand: item.brand,
            category: item.category,
            price: item.price,
            quantity: item.quantity || 1,
            unit: item.unit || 'pcs'
        }));
        
        const { error: itemsError } = await supabase
            .from('purchase_items')
            .insert(purchaseItems);
        
        if (itemsError) throw itemsError;
        
        // Update predictions
        for (const item of items) {
            const { data: existingPrediction } = await supabase
                .from('predictions')
                .select('*')
                .eq('user_id', user.id)
                .eq('item_name', item.name.toLowerCase())
                .single();
            
            if (existingPrediction) {
                await supabase
                    .from('predictions')
                    .update({
                        avg_quantity: (existingPrediction.avg_quantity + (item.quantity || 1)) / 2,
                        last_purchase: new Date().toISOString().split('T')[0],
                        updated_at: new Date().toISOString()
                    })
                    .eq('id', existingPrediction.id);
            } else {
                await supabase
                    .from('predictions')
                    .insert({
                        user_id: user.id,
                        item_name: item.name.toLowerCase(),
                        avg_quantity: item.quantity || 1,
                        unit: item.unit || 'pcs',
                        last_purchase: new Date().toISOString().split('T')[0],
                        purchase_frequency: 30
                    });
            }
        }
        
        res.json({ message: 'Purchase recorded', purchaseId: purchase.id });
    } catch (error) {
        console.error('Purchase error:', error);
        res.status(500).json({ error: 'Failed to record purchase' });
    }
});

app.get('/api/purchase-history', authenticateToken, async (req, res) => {
    try {
        const { data: user } = await supabase
            .from('users')
            .select('id')
            .eq('email', req.user.email)
            .single();
        
        const { data: purchases, error } = await supabase
            .from('purchases')
            .select(`
                id,
                platform,
                total_amount,
                purchase_date,
                purchase_items (
                    item_name,
                    brand,
                    price,
                    quantity
                )
            `)
            .eq('user_id', user.id)
            .order('purchase_date', { ascending: false })
            .limit(50);
        
        if (error) throw error;
        
        const history = purchases.map(p => ({
            id: p.id,
            date: p.purchase_date,
            platform: p.platform,
            totalAmount: p.total_amount,
            items: p.purchase_items.map(i => ({
                name: i.item_name,
                brand: i.brand,
                price: i.price,
                quantity: i.quantity
            }))
        }));
        
        res.json({ history });
    } catch (error) {
        console.error('Purchase history error:', error);
        res.status(500).json({ error: 'Failed to fetch history' });
    }
});

// ==================== INVENTORY ROUTES (SUPABASE) ====================
app.get('/api/inventory', authenticateToken, async (req, res) => {
    try {
        const { data: user } = await supabase
            .from('users')
            .select('id')
            .eq('email', req.user.email)
            .single();
        
        const { data: inventory, error } = await supabase
            .from('inventory')
            .select('*')
            .eq('user_id', user.id)
            .order('expiry_date', { ascending: true });
        
        if (error) throw error;
        
        const today = new Date();
        const items = inventory.map(item => {
            const expiry = new Date(item.expiry_date);
            const daysUntilExpiry = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
            let expiryStatus = 'good';
            if (daysUntilExpiry <= 0) expiryStatus = 'expired';
            else if (daysUntilExpiry <= 7) expiryStatus = 'expiring-soon';
            
            return {
                id: item.id,
                item: item.item_name,
                quantity: item.quantity,
                remaining: item.remaining,
                unit: item.unit,
                purchaseDate: item.purchase_date,
                expiryDate: item.expiry_date,
                daysUntilExpiry,
                expiryStatus
            };
        });
        
        res.json({ items });
    } catch (error) {
        console.error('Inventory fetch error:', error);
        res.status(500).json({ error: 'Failed to fetch inventory' });
    }
});

app.post('/api/inventory', authenticateToken, async (req, res) => {
    try {
        const { item, quantity, unit, expiryDate } = req.body;
        
        const { data: user } = await supabase
            .from('users')
            .select('id')
            .eq('email', req.user.email)
            .single();
        
        const { data: newItem, error } = await supabase
            .from('inventory')
            .insert({
                user_id: user.id,
                item_name: item,
                quantity,
                remaining: quantity,
                unit,
                purchase_date: new Date().toISOString().split('T')[0],
                expiry_date: expiryDate
            })
            .select()
            .single();
        
        if (error) throw error;
        
        res.json({ message: 'Item added', item: newItem });
    } catch (error) {
        console.error('Inventory add error:', error);
        res.status(500).json({ error: 'Failed to add item' });
    }
});

app.put('/api/inventory/:id', authenticateToken, async (req, res) => {
    try {
        const { remaining } = req.body;
        
        if (remaining <= 0) {
            await supabase.from('inventory').delete().eq('id', req.params.id);
            return res.json({ message: 'Item removed' });
        }
        
        const { error } = await supabase
            .from('inventory')
            .update({ remaining, updated_at: new Date().toISOString() })
            .eq('id', req.params.id);
        
        if (error) throw error;
        
        res.json({ message: 'Inventory updated' });
    } catch (error) {
        console.error('Inventory update error:', error);
        res.status(500).json({ error: 'Failed to update inventory' });
    }
});

app.delete('/api/inventory/:id', authenticateToken, async (req, res) => {
    try {
        const { error } = await supabase
            .from('inventory')
            .delete()
            .eq('id', req.params.id);
        
        if (error) throw error;
        
        res.json({ message: 'Item removed' });
    } catch (error) {
        console.error('Inventory delete error:', error);
        res.status(500).json({ error: 'Failed to delete item' });
    }
});

// ==================== PREDICTIONS ROUTES (SUPABASE) ====================
app.get('/api/predictions', authenticateToken, async (req, res) => {
    try {
        const { data: user } = await supabase
            .from('users')
            .select('id')
            .eq('email', req.user.email)
            .single();
        
        const { data: predictions, error } = await supabase
            .from('predictions')
            .select('*')
            .eq('user_id', user.id);
        
        if (error) throw error;
        
        const today = new Date();
        const predictionList = predictions.map(p => {
            const lastPurchase = new Date(p.last_purchase);
            const daysSinceLastPurchase = Math.ceil((today - lastPurchase) / (1000 * 60 * 60 * 24));
            const daysUntilNeeded = p.purchase_frequency - daysSinceLastPurchase;
            
            let urgency = 'low';
            if (daysUntilNeeded <= 0) urgency = 'high';
            else if (daysUntilNeeded <= 7) urgency = 'medium';
            
            return {
                item: p.item_name,
                avgQuantity: p.avg_quantity,
                unit: p.unit,
                daysSinceLastPurchase,
                estimatedPurchaseInterval: p.purchase_frequency,
                daysUntilNeeded,
                urgency
            };
        });
        
        predictionList.sort((a, b) => a.daysUntilNeeded - b.daysUntilNeeded);
        
        res.json({ predictions: predictionList });
    } catch (error) {
        console.error('Predictions error:', error);
        res.status(500).json({ error: 'Failed to fetch predictions' });
    }
});

// ==================== FESTIVALS ROUTES ====================
app.get('/api/festivals', authenticateToken, (req, res) => {
    const currentMonth = new Date().getMonth() + 1;
    const upcomingFestivals = [];
    
    for (const [id, festival] of Object.entries(festivals)) {
        let monthsUntil = festival.month - currentMonth;
        if (monthsUntil < 0) monthsUntil += 12;
        if (monthsUntil <= 3) {
            upcomingFestivals.push({
                id,
                name: festival.name,
                month: festival.month,
                monthsUntil,
                description: festival.description,
                essentialItems: festival.essentialItems,
                suggestedBudgetIncrease: `${Math.round((festival.budgetMultiplier - 1) * 100)}%`
            });
        }
    }
    
    upcomingFestivals.sort((a, b) => a.monthsUntil - b.monthsUntil);
    res.json({ festivals: upcomingFestivals });
});

app.get('/api/festival/:id', authenticateToken, async (req, res) => {
    const festival = festivals[req.params.id];
    if (!festival) return res.status(404).json({ error: 'Festival not found' });
    
    try {
        const { data: user } = await supabase
            .from('users')
            .select('monthly_budget')
            .eq('email', req.user.email)
            .single();
        
        const estimatedCost = Math.round(user.monthly_budget * festival.budgetMultiplier);
        
        res.json({
            festival,
            estimatedCost,
            recommendation: `Start saving ₹${Math.round((estimatedCost - user.monthly_budget) / 2)} per month for this festival`
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch festival details' });
    }
});

// ==================== BUDGET PLANNING ROUTES (SUPABASE) ====================
app.get('/api/budget-plan', authenticateToken, async (req, res) => {
    try {
        const { data: user } = await supabase
            .from('users')
            .select('id, monthly_budget')
            .eq('email', req.user.email)
            .single();
        
        const startOfMonth = new Date();
        startOfMonth.setDate(1);
        startOfMonth.setHours(0, 0, 0, 0);
        
        const { data: purchases } = await supabase
            .from('purchases')
            .select('total_amount')
            .eq('user_id', user.id)
            .gte('purchase_date', startOfMonth.toISOString());
        
        const thisMonthSpent = purchases?.reduce((sum, p) => sum + parseFloat(p.total_amount), 0) || 0;
        const remainingBudget = user.monthly_budget - thisMonthSpent;
        const today = new Date();
        const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
        const daysRemaining = daysInMonth - today.getDate();
        const dailyBudget = Math.round(remainingBudget / Math.max(daysRemaining, 1));
        
        // Get category spending
        const { data: categoryData } = await supabase
            .from('purchase_items')
            .select('category, price')
            .in('purchase_id', purchases?.map(p => p.id) || []);
        
        const categorySpending = {};
        categoryData?.forEach(item => {
            const cat = item.category || 'other';
            categorySpending[cat] = (categorySpending[cat] || 0) + parseFloat(item.price);
        });
        
        // Festival alert
        const currentMonth = new Date().getMonth() + 1;
        let festivalAlert = null;
        for (const [id, festival] of Object.entries(festivals)) {
            let monthsUntil = festival.month - currentMonth;
            if (monthsUntil < 0) monthsUntil += 12;
            if (monthsUntil <= 2 && monthsUntil > 0) {
                festivalAlert = {
                    festival: festival.name,
                    message: `${festival.name} is coming in ${monthsUntil} month(s)!`,
                    suggestedSavings: Math.round(user.monthly_budget * (festival.budgetMultiplier - 1) / 2)
                };
                break;
            }
        }
        
        res.json({
            monthlyBudget: user.monthly_budget,
            thisMonthSpent: Math.round(thisMonthSpent),
            remainingBudget: Math.round(remainingBudget),
            dailyBudget,
            daysRemaining,
            spendingProgress: Math.round((thisMonthSpent / user.monthly_budget) * 100),
            categorySpending,
            festivalAlert
        });
    } catch (error) {
        console.error('Budget plan error:', error);
        res.status(500).json({ error: 'Failed to fetch budget plan' });
    }
});

// ==================== REMINDERS ROUTES (SUPABASE) ====================
app.get('/api/reminders', authenticateToken, async (req, res) => {
    try {
        const reminders = [];
        
        const { data: user } = await supabase
            .from('users')
            .select('id')
            .eq('email', req.user.email)
            .single();
        
        // Check inventory for expiring/expired items
        const { data: inventory } = await supabase
            .from('inventory')
            .select('*')
            .eq('user_id', user.id);
        
        const today = new Date();
        inventory?.forEach(item => {
            const expiry = new Date(item.expiry_date);
            const daysUntilExpiry = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
            
            if (daysUntilExpiry <= 0) {
                reminders.push({
                    type: 'expired',
                    priority: 'high',
                    message: `${item.item_name} has expired! Consider disposing.`
                });
            } else if (daysUntilExpiry <= 3) {
                reminders.push({
                    type: 'expiry',
                    priority: 'high',
                    message: `${item.item_name} expires in ${daysUntilExpiry} day(s)! Use soon.`
                });
            } else if (daysUntilExpiry <= 7) {
                reminders.push({
                    type: 'expiry',
                    priority: 'medium',
                    message: `${item.item_name} expires in ${daysUntilExpiry} days.`
                });
            }
            
            if (item.remaining <= item.quantity * 0.2) {
                reminders.push({
                    type: 'low-stock',
                    priority: 'medium',
                    message: `${item.item_name} is running low (${item.remaining} ${item.unit} left).`
                });
            }
        });
        
        // Check predictions for restock reminders
        const { data: predictions } = await supabase
            .from('predictions')
            .select('*')
            .eq('user_id', user.id);
        
        predictions?.forEach(p => {
            const lastPurchase = new Date(p.last_purchase);
            const daysSince = Math.ceil((today - lastPurchase) / (1000 * 60 * 60 * 24));
            if (daysSince >= p.purchase_frequency) {
                reminders.push({
                    type: 'restock',
                    priority: daysSince > p.purchase_frequency + 3 ? 'high' : 'medium',
                    message: `Time to restock ${p.item_name}. Last purchased ${daysSince} days ago.`
                });
            }
        });
        
        reminders.sort((a, b) => {
            const priority = { high: 0, medium: 1, low: 2 };
            return priority[a.priority] - priority[b.priority];
        });
        
        res.json({ reminders });
    } catch (error) {
        console.error('Reminders error:', error);
        res.status(500).json({ error: 'Failed to fetch reminders' });
    }
});

// ==================== DASHBOARD STATS (SUPABASE) ====================
app.get('/api/dashboard-stats', authenticateToken, async (req, res) => {
    try {
        const { data: user } = await supabase
            .from('users')
            .select('id, monthly_budget')
            .eq('email', req.user.email)
            .single();
        
        // Get this month's purchases
        const startOfMonth = new Date();
        startOfMonth.setDate(1);
        startOfMonth.setHours(0, 0, 0, 0);
        
        const { data: purchases } = await supabase
            .from('purchases')
            .select('total_amount')
            .eq('user_id', user.id)
            .gte('purchase_date', startOfMonth.toISOString());
        
        // Get all purchases for lifetime spent
        const { data: allPurchases } = await supabase
            .from('purchases')
            .select('total_amount')
            .eq('user_id', user.id);
        
        const thisMonthSpent = purchases?.reduce((sum, p) => sum + parseFloat(p.total_amount), 0) || 0;
        const lifetimeSpent = allPurchases?.reduce((sum, p) => sum + parseFloat(p.total_amount), 0) || 0;
        
        // Get inventory stats
        const { data: inventory } = await supabase
            .from('inventory')
            .select('*')
            .eq('user_id', user.id);
        
        const today = new Date();
        let expiringCount = 0;
        inventory?.forEach(item => {
            const expiry = new Date(item.expiry_date);
            const daysUntilExpiry = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
            if (daysUntilExpiry <= 7 && daysUntilExpiry > 0) expiringCount++;
        });
        
        res.json({
            budget: {
                monthly: user.monthly_budget,
                spent: Math.round(thisMonthSpent),
                remaining: Math.round(user.monthly_budget - thisMonthSpent),
                percentage: Math.round((thisMonthSpent / user.monthly_budget) * 100)
            },
            inventory: {
                totalItems: inventory?.length || 0,
                expiringCount
            },
            purchases: {
                thisMonthCount: purchases?.length || 0,
                lifetimeSpent: Math.round(lifetimeSpent)
            }
        });
    } catch (error) {
        console.error('Dashboard stats error:', error);
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
});

// ==================== START SERVER ====================
app.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════════════════════╗
║     🛒 Smart Shopping Assistant (Supabase Edition) 🛒     ║
╠═══════════════════════════════════════════════════════════╣
║  Server running at: http://localhost:${PORT}                 ║
║  Database: Supabase PostgreSQL                             ║
╠═══════════════════════════════════════════════════════════╣
║  SETUP INSTRUCTIONS:                                       ║
║  1. Go to https://supabase.com                             ║
║  2. Create a new project                                   ║
║  3. Run supabase-schema.sql in SQL Editor                  ║
║  4. Copy your URL and anon key from Settings > API         ║
║  5. Update SUPABASE_URL and SUPABASE_KEY in this file      ║
╠═══════════════════════════════════════════════════════════╣
║  Features:                                                 ║
║  ✅ User Authentication (PostgreSQL)                       ║
║  ✅ Product Search & Comparison                            ║
║  ✅ Card Offers (HDFC, ICICI, SBI, Axis, Kotak)            ║
║  ✅ Purchase History                                       ║
║  ✅ Inventory Management                                   ║
║  ✅ AI Predictions                                         ║
║  ✅ Festival Planning                                      ║
║  ✅ Budget Tracking                                        ║
╚═══════════════════════════════════════════════════════════╝
    `);
});
