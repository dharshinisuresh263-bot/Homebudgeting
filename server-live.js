const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const axios = require('axios');
const cheerio = require('cheerio');
const { createClient } = require('@supabase/supabase-js');

// Supabase Configuration
const SUPABASE_URL = 'https://alhqcezqxmvdbkslenfi.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFsaHFjZXpxeG12ZGJrc2xlbmZpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMwMzA2NDgsImV4cCI6MjA4ODYwNjY0OH0.q6fr5Sp7cy2kC7NaGvNY0W-Qt3I8A0w56uFbXEzkD64';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = 'smart-shopping-secret-key-2026';

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Route for dashboard
app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

// ==================== SHOPPING PLATFORMS ====================
const shoppingPlatforms = {
    amazon: {
        name: 'Amazon India',
        logo: '🛒',
        baseUrl: 'https://www.amazon.in',
        searchUrl: 'https://www.amazon.in/s?k=',
        deliveryDays: 2,
        color: '#FF9900'
    },
    flipkart: {
        name: 'Flipkart',
        logo: '🛍️',
        baseUrl: 'https://www.flipkart.com',
        searchUrl: 'https://www.flipkart.com/search?q=',
        deliveryDays: 2,
        color: '#2874F0'
    },
    bigbasket: {
        name: 'BigBasket',
        logo: '🧺',
        baseUrl: 'https://www.bigbasket.com',
        searchUrl: 'https://www.bigbasket.com/ps/?q=',
        deliveryDays: 1,
        color: '#84C225'
    },
    jiomart: {
        name: 'JioMart',
        logo: '🏪',
        baseUrl: 'https://www.jiomart.com',
        searchUrl: 'https://www.jiomart.com/search/',
        deliveryDays: 1,
        color: '#0078AD'
    },
    dmart: {
        name: 'DMart Ready',
        logo: '📦',
        baseUrl: 'https://www.dmart.in',
        searchUrl: 'https://www.dmart.in/searchResult?query=',
        deliveryDays: 1,
        color: '#E31837'
    },
    blinkit: {
        name: 'Blinkit',
        logo: '⚡',
        baseUrl: 'https://blinkit.com',
        searchUrl: 'https://blinkit.com/s/?q=',
        deliveryDays: 0,
        color: '#F8CB46'
    },
    zepto: {
        name: 'Zepto',
        logo: '🚀',
        baseUrl: 'https://www.zeptonow.com',
        searchUrl: 'https://www.zeptonow.com/search?query=',
        deliveryDays: 0,
        color: '#8B5CF6'
    },
    swiggy: {
        name: 'Swiggy Instamart',
        logo: '🍊',
        baseUrl: 'https://www.swiggy.com/instamart',
        searchUrl: 'https://www.swiggy.com/instamart/search?query=',
        deliveryDays: 0,
        color: '#FC8019'
    }
};

// ==================== PRODUCT CATEGORIES ====================
const productCategories = {
    vegetables: {
        name: 'Vegetables',
        icon: '🥬',
        items: ['tomato', 'onion', 'potato', 'carrot', 'cabbage', 'cauliflower', 'brinjal', 'ladyfinger', 'spinach', 'capsicum', 'cucumber', 'beans', 'peas', 'garlic', 'ginger', 'green chilli', 'coriander', 'mint', 'curry leaves', 'drumstick', 'bitter gourd', 'bottle gourd', 'ridge gourd', 'pumpkin', 'radish', 'beetroot', 'mushroom']
    },
    fruits: {
        name: 'Fruits',
        icon: '🍎',
        items: ['apple', 'banana', 'orange', 'mango', 'grapes', 'pomegranate', 'papaya', 'watermelon', 'muskmelon', 'pineapple', 'guava', 'kiwi', 'strawberry', 'lemon', 'coconut', 'sapota', 'custard apple', 'fig', 'jackfruit', 'litchi', 'pear', 'plum', 'cherry', 'dragon fruit', 'avocado']
    },
    dairy: {
        name: 'Dairy & Eggs',
        icon: '🥛',
        items: ['milk', 'curd', 'paneer', 'cheese', 'butter', 'ghee', 'cream', 'buttermilk', 'lassi', 'eggs', 'milk powder', 'condensed milk', 'yogurt', 'tofu', 'soy milk', 'almond milk']
    },
    staples: {
        name: 'Staples & Grains',
        icon: '🌾',
        items: ['rice', 'wheat', 'atta', 'maida', 'sooji', 'besan', 'poha', 'oats', 'daliya', 'quinoa', 'barley', 'ragi', 'jowar', 'bajra', 'corn flour', 'rice flour', 'idli rava']
    },
    pulses: {
        name: 'Pulses & Lentils',
        icon: '🫘',
        items: ['toor dal', 'moong dal', 'chana dal', 'urad dal', 'masoor dal', 'rajma', 'chole', 'black eyed peas', 'green gram', 'horse gram', 'mixed dal', 'kabuli chana']
    },
    spices: {
        name: 'Spices & Masala',
        icon: '🌶️',
        items: ['turmeric', 'red chilli powder', 'coriander powder', 'cumin powder', 'garam masala', 'biryani masala', 'sambar powder', 'rasam powder', 'chaat masala', 'kitchen king', 'meat masala', 'fish masala', 'black pepper', 'cardamom', 'cinnamon', 'cloves', 'bay leaf', 'star anise', 'fennel seeds', 'mustard seeds', 'fenugreek', 'asafoetida']
    },
    oil: {
        name: 'Cooking Oil',
        icon: '🫒',
        items: ['sunflower oil', 'groundnut oil', 'mustard oil', 'coconut oil', 'olive oil', 'sesame oil', 'rice bran oil', 'soybean oil', 'vegetable oil', 'castor oil']
    },
    beverages: {
        name: 'Beverages',
        icon: '☕',
        items: ['tea', 'coffee', 'green tea', 'health drink', 'horlicks', 'bournvita', 'complan', 'boost', 'fruit juice', 'soft drinks', 'energy drinks', 'coconut water', 'buttermilk', 'lassi']
    },
    snacks: {
        name: 'Snacks & Biscuits',
        icon: '🍪',
        items: ['biscuits', 'cookies', 'chips', 'namkeen', 'mixture', 'murukku', 'chakli', 'banana chips', 'popcorn', 'chocolates', 'candy', 'dry fruits', 'nuts', 'peanuts', 'cashew', 'almonds', 'raisins', 'dates']
    },
    bakery: {
        name: 'Bread & Bakery',
        icon: '🍞',
        items: ['bread', 'pav', 'bun', 'cake', 'pastry', 'croissant', 'muffin', 'pizza base', 'burger bun', 'sandwich bread', 'brown bread', 'multigrain bread', 'rusk']
    },
    cleaning: {
        name: 'Cleaning & Household',
        icon: '🧹',
        items: ['detergent', 'washing powder', 'liquid detergent', 'dishwash', 'vim bar', 'floor cleaner', 'toilet cleaner', 'glass cleaner', 'phenyl', 'colin', 'lizol', 'harpic', 'garbage bags', 'broom', 'mop', 'scrubber', 'sponge', 'brush']
    },
    personal: {
        name: 'Personal Care',
        icon: '🧴',
        items: ['soap', 'shampoo', 'conditioner', 'body wash', 'face wash', 'toothpaste', 'toothbrush', 'mouthwash', 'deodorant', 'perfume', 'lotion', 'cream', 'sunscreen', 'hair oil', 'comb', 'razor', 'shaving cream', 'sanitary pads', 'diapers', 'cotton', 'bandage']
    },
    baby: {
        name: 'Baby Care',
        icon: '👶',
        items: ['baby food', 'cerelac', 'baby diapers', 'wipes', 'baby powder', 'baby oil', 'baby lotion', 'baby soap', 'baby shampoo', 'feeding bottle', 'sipper', 'teether']
    },
    stationery: {
        name: 'Stationery',
        icon: '✏️',
        items: ['pen', 'pencil', 'notebook', 'eraser', 'sharpener', 'ruler', 'geometry box', 'colors', 'crayons', 'sketch pens', 'markers', 'glue', 'tape', 'scissors', 'stapler', 'paper clips', 'files', 'folders', 'sticky notes', 'whiteboard', 'chart paper', 'drawing book', 'exam pad']
    },
    pooja: {
        name: 'Pooja Items',
        icon: '🪔',
        items: ['agarbatti', 'incense sticks', 'dhoop', 'camphor', 'kumkum', 'turmeric', 'sandalwood', 'flower', 'coconut', 'banana', 'betel leaves', 'supari', 'cotton wicks', 'oil lamp', 'pooja thali', 'bell', 'idols']
    },
    meat: {
        name: 'Meat & Seafood',
        icon: '🍖',
        items: ['chicken', 'mutton', 'fish', 'prawns', 'eggs', 'crab', 'lobster', 'chicken breast', 'chicken wings', 'keema', 'liver', 'sausage', 'salami', 'bacon']
    },
    frozen: {
        name: 'Frozen Foods',
        icon: '🧊',
        items: ['frozen peas', 'frozen corn', 'frozen vegetables', 'ice cream', 'frozen paratha', 'frozen samosa', 'frozen momos', 'frozen chicken', 'frozen fish', 'french fries', 'nuggets', 'frozen pizza']
    },
    ready: {
        name: 'Ready to Eat',
        icon: '🍲',
        items: ['instant noodles', 'maggi', 'pasta', 'soup', 'ready meals', 'pickle', 'jam', 'ketchup', 'sauce', 'mayonnaise', 'peanut butter', 'honey', 'spreads', 'dosa batter', 'idli batter']
    }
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

// ==================== FESTIVALS DATABASE ====================
const festivals = {
    diwali: { name: 'Diwali', month: 10, description: 'Festival of Lights', essentialItems: ['sweets', 'dry fruits', 'diyas', 'candles', 'crackers', 'gifts', 'new clothes', 'decorations', 'pooja items', 'rangoli'], budgetMultiplier: 2.5 },
    holi: { name: 'Holi', month: 3, description: 'Festival of Colors', essentialItems: ['colors', 'sweets', 'thandai', 'pichkari', 'balloons', 'white clothes', 'snacks', 'coconut oil'], budgetMultiplier: 1.5 },
    eid: { name: 'Eid', month: 4, description: 'Festival of Breaking Fast', essentialItems: ['seviyan', 'dry fruits', 'meat', 'rice', 'spices', 'sweets', 'new clothes', 'perfumes', 'gifts'], budgetMultiplier: 2.0 },
    christmas: { name: 'Christmas', month: 12, description: 'Festival of Joy', essentialItems: ['cake', 'wine', 'decorations', 'gifts', 'christmas tree', 'candles', 'chocolates', 'new clothes'], budgetMultiplier: 1.8 },
    pongal: { name: 'Pongal', month: 1, description: 'Harvest Festival', essentialItems: ['rice', 'jaggery', 'sugarcane', 'turmeric', 'milk', 'banana', 'coconut', 'kolam powder'], budgetMultiplier: 1.5 },
    navratri: { name: 'Navratri', month: 10, description: 'Nine Nights Festival', essentialItems: ['sarees', 'jewelry', 'pooja items', 'fasting foods', 'fruits', 'coconut', 'flowers', 'diyas'], budgetMultiplier: 1.8 },
    onam: { name: 'Onam', month: 8, description: 'Kerala Harvest Festival', essentialItems: ['banana leaves', 'flowers', 'rice', 'coconut', 'vegetables', 'payasam ingredients', 'new clothes'], budgetMultiplier: 1.6 }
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

// ==================== AUTH ROUTES ====================
app.post('/api/signup', async (req, res) => {
    try {
        const { username, email, password, monthlyBudget, familySize } = req.body;
        console.log('Signup attempt for:', email);
        
        const { data: existingUsers } = await supabase.from('users').select('email').eq('email', email);
        if (existingUsers && existingUsers.length > 0) {
            return res.status(400).json({ error: 'Email already exists' });
        }
        
        const hashedPassword = await bcrypt.hash(password, 10);
        const { data: newUser, error } = await supabase.from('users').insert({
            username, email, password_hash: hashedPassword,
            monthly_budget: monthlyBudget || 10000, family_size: familySize || 2,
            cards: [], preferred_platforms: [], preferred_brands: [], dietary_restrictions: []
        }).select().single();
        
        if (error) throw error;
        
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
        const { data: user, error } = await supabase.from('users').select('*').eq('email', email).single();
        
        if (error || !user || !(await bcrypt.compare(password, user.password_hash))) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }
        
        const token = jwt.sign({ id: user.id, email, username: user.username }, JWT_SECRET, { expiresIn: '7d' });
        res.json({ token, user: { username: user.username, email, monthlyBudget: user.monthly_budget, familySize: user.family_size, cards: user.cards || [] } });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Login failed' });
    }
});

// ==================== PROFILE ROUTES ====================
app.get('/api/profile', authenticateToken, async (req, res) => {
    try {
        const { data: user } = await supabase.from('users').select('*').eq('email', req.user.email).single();
        res.json({
            username: user.username, email: user.email, monthlyBudget: user.monthly_budget,
            familySize: user.family_size, cards: user.cards || [],
            preferences: { preferredPlatforms: user.preferred_platforms || [], preferredBrands: user.preferred_brands || [], dietaryRestrictions: user.dietary_restrictions || [] }
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch profile' });
    }
});

app.put('/api/profile', authenticateToken, async (req, res) => {
    try {
        const { monthlyBudget, familySize, cards, preferences } = req.body;
        const updateData = { updated_at: new Date().toISOString() };
        if (monthlyBudget) updateData.monthly_budget = monthlyBudget;
        if (familySize) updateData.family_size = familySize;
        if (cards) updateData.cards = cards;
        if (preferences) {
            if (preferences.preferredPlatforms) updateData.preferred_platforms = preferences.preferredPlatforms;
            if (preferences.preferredBrands) updateData.preferred_brands = preferences.preferredBrands;
            if (preferences.dietaryRestrictions) updateData.dietary_restrictions = preferences.dietaryRestrictions;
        }
        await supabase.from('users').update(updateData).eq('email', req.user.email);
        res.json({ message: 'Profile updated' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update profile' });
    }
});

// ==================== LIVE PRODUCT SEARCH ====================
app.post('/api/search', authenticateToken, async (req, res) => {
    try {
        const { products, budget } = req.body;
        const productList = products.split(/[,\n]+/).map(p => p.trim().toLowerCase()).filter(p => p);
        
        const results = {};
        
        for (const product of productList) {
            // Generate search links for all platforms
            const searchLinks = {};
            for (const [key, platform] of Object.entries(shoppingPlatforms)) {
                const encodedProduct = encodeURIComponent(product);
                searchLinks[key] = {
                    name: platform.name,
                    logo: platform.logo,
                    searchUrl: platform.searchUrl + encodedProduct,
                    deliveryDays: platform.deliveryDays,
                    color: platform.color
                };
            }
            
            // Find category for the product
            let category = 'general';
            for (const [catKey, catData] of Object.entries(productCategories)) {
                if (catData.items.some(item => item.includes(product) || product.includes(item))) {
                    category = catKey;
                    break;
                }
            }
            
            results[product] = {
                searchLinks,
                category,
                categoryInfo: productCategories[category] || { name: 'General', icon: '📦' }
            };
        }
        
        res.json({
            results,
            platforms: shoppingPlatforms,
            message: 'Click on any platform to see real-time prices'
        });
    } catch (error) {
        console.error('Search error:', error);
        res.status(500).json({ error: 'Search failed' });
    }
});

// ==================== GET PRODUCT CATEGORIES ====================
app.get('/api/categories', authenticateToken, (req, res) => {
    const categories = Object.entries(productCategories).map(([key, value]) => ({
        id: key,
        name: value.name,
        icon: value.icon,
        itemCount: value.items.length,
        sampleItems: value.items.slice(0, 5)
    }));
    res.json({ categories });
});

// ==================== GET ITEMS BY CATEGORY ====================
app.get('/api/category/:id', authenticateToken, (req, res) => {
    const category = productCategories[req.params.id];
    if (!category) return res.status(404).json({ error: 'Category not found' });
    
    const items = category.items.map(item => {
        const searchLinks = {};
        for (const [key, platform] of Object.entries(shoppingPlatforms)) {
            searchLinks[key] = {
                name: platform.name,
                logo: platform.logo,
                searchUrl: platform.searchUrl + encodeURIComponent(item),
                color: platform.color
            };
        }
        return { name: item, searchLinks };
    });
    
    res.json({ category: { ...category, id: req.params.id }, items });
});

// ==================== QUICK BUY LINKS ====================
app.post('/api/quick-buy', authenticateToken, (req, res) => {
    const { items } = req.body; // Array of item names
    
    const buyLinks = {};
    for (const [key, platform] of Object.entries(shoppingPlatforms)) {
        // Generate cart/search URL for multiple items
        const query = items.join(' ');
        buyLinks[key] = {
            name: platform.name,
            logo: platform.logo,
            searchUrl: platform.searchUrl + encodeURIComponent(query),
            deliveryDays: platform.deliveryDays,
            color: platform.color
        };
    }
    
    res.json({ buyLinks, itemCount: items.length });
});

// ==================== PRICE COMPARISON HELPER ====================
app.get('/api/compare/:product', authenticateToken, (req, res) => {
    const product = req.params.product;
    const encodedProduct = encodeURIComponent(product);
    
    const comparison = Object.entries(shoppingPlatforms).map(([key, platform]) => ({
        platform: key,
        name: platform.name,
        logo: platform.logo,
        searchUrl: platform.searchUrl + encodedProduct,
        deliveryDays: platform.deliveryDays,
        deliveryText: platform.deliveryDays === 0 ? '10-20 mins' : `${platform.deliveryDays} day(s)`,
        color: platform.color
    }));
    
    res.json({
        product,
        comparison,
        tip: 'Open multiple links to compare real-time prices!'
    });
});

// ==================== CARD OFFERS ====================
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
                    platformKey: offer.platform,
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
    res.json({ offers: applicableOffers, bestOffer: applicableOffers[0] || null });
});

// ==================== PURCHASE ROUTES ====================
app.post('/api/purchase', authenticateToken, async (req, res) => {
    try {
        const { items, totalAmount, platform } = req.body;
        const { data: user } = await supabase.from('users').select('id').eq('email', req.user.email).single();
        
        const { data: purchase, error: purchaseError } = await supabase.from('purchases').insert({
            user_id: user.id, platform, total_amount: totalAmount
        }).select().single();
        
        if (purchaseError) throw purchaseError;
        
        const purchaseItems = items.map(item => ({
            purchase_id: purchase.id, item_name: item.name, brand: item.brand || '',
            category: item.category || '', price: item.price, quantity: item.quantity || 1, unit: item.unit || 'pcs'
        }));
        
        await supabase.from('purchase_items').insert(purchaseItems);
        
        // Update predictions
        for (const item of items) {
            const { data: existing } = await supabase.from('predictions')
                .select('*').eq('user_id', user.id).eq('item_name', item.name.toLowerCase()).single();
            
            if (existing) {
                await supabase.from('predictions').update({
                    avg_quantity: (existing.avg_quantity + (item.quantity || 1)) / 2,
                    last_purchase: new Date().toISOString().split('T')[0],
                    updated_at: new Date().toISOString()
                }).eq('id', existing.id);
            } else {
                await supabase.from('predictions').insert({
                    user_id: user.id, item_name: item.name.toLowerCase(),
                    avg_quantity: item.quantity || 1, unit: item.unit || 'pcs',
                    last_purchase: new Date().toISOString().split('T')[0], purchase_frequency: 30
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
        const { data: user } = await supabase.from('users').select('id').eq('email', req.user.email).single();
        const { data: purchases } = await supabase.from('purchases')
            .select(`id, platform, total_amount, purchase_date, purchase_items (item_name, brand, price, quantity)`)
            .eq('user_id', user.id).order('purchase_date', { ascending: false }).limit(50);
        
        const history = purchases?.map(p => ({
            id: p.id, date: p.purchase_date, platform: p.platform, totalAmount: p.total_amount,
            items: p.purchase_items.map(i => ({ name: i.item_name, brand: i.brand, price: i.price, quantity: i.quantity }))
        })) || [];
        
        res.json({ history });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch history' });
    }
});

// ==================== INVENTORY ROUTES ====================
app.get('/api/inventory', authenticateToken, async (req, res) => {
    try {
        const { data: user } = await supabase.from('users').select('id').eq('email', req.user.email).single();
        const { data: inventory } = await supabase.from('inventory').select('*').eq('user_id', user.id).order('expiry_date', { ascending: true });
        
        const today = new Date();
        const items = (inventory || []).map(item => {
            const expiry = new Date(item.expiry_date);
            const daysUntilExpiry = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
            let expiryStatus = 'good';
            if (daysUntilExpiry <= 0) expiryStatus = 'expired';
            else if (daysUntilExpiry <= 7) expiryStatus = 'expiring-soon';
            
            return {
                id: item.id, item: item.item_name, quantity: item.quantity, remaining: item.remaining,
                unit: item.unit, purchaseDate: item.purchase_date, expiryDate: item.expiry_date, daysUntilExpiry, expiryStatus
            };
        });
        
        res.json({ items });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch inventory' });
    }
});

app.post('/api/inventory', authenticateToken, async (req, res) => {
    try {
        const { item, quantity, unit, expiryDate } = req.body;
        const { data: user } = await supabase.from('users').select('id').eq('email', req.user.email).single();
        
        const { data: newItem, error } = await supabase.from('inventory').insert({
            user_id: user.id, item_name: item, quantity, remaining: quantity, unit,
            purchase_date: new Date().toISOString().split('T')[0], expiry_date: expiryDate
        }).select().single();
        
        if (error) throw error;
        res.json({ message: 'Item added', item: newItem });
    } catch (error) {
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
        await supabase.from('inventory').update({ remaining, updated_at: new Date().toISOString() }).eq('id', req.params.id);
        res.json({ message: 'Inventory updated' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update inventory' });
    }
});

app.delete('/api/inventory/:id', authenticateToken, async (req, res) => {
    try {
        await supabase.from('inventory').delete().eq('id', req.params.id);
        res.json({ message: 'Item removed' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete item' });
    }
});

// ==================== PREDICTIONS ====================
app.get('/api/predictions', authenticateToken, async (req, res) => {
    try {
        const { data: user } = await supabase.from('users').select('id').eq('email', req.user.email).single();
        const { data: predictions } = await supabase.from('predictions').select('*').eq('user_id', user.id);
        
        const today = new Date();
        const predictionList = (predictions || []).map(p => {
            const lastPurchase = new Date(p.last_purchase);
            const daysSinceLastPurchase = Math.ceil((today - lastPurchase) / (1000 * 60 * 60 * 24));
            const daysUntilNeeded = p.purchase_frequency - daysSinceLastPurchase;
            let urgency = 'low';
            if (daysUntilNeeded <= 0) urgency = 'high';
            else if (daysUntilNeeded <= 7) urgency = 'medium';
            
            // Generate quick buy links
            const buyLinks = {};
            for (const [key, platform] of Object.entries(shoppingPlatforms)) {
                buyLinks[key] = platform.searchUrl + encodeURIComponent(p.item_name);
            }
            
            return {
                item: p.item_name, avgQuantity: p.avg_quantity, unit: p.unit,
                daysSinceLastPurchase, estimatedPurchaseInterval: p.purchase_frequency,
                daysUntilNeeded, urgency, buyLinks
            };
        }).sort((a, b) => a.daysUntilNeeded - b.daysUntilNeeded);
        
        res.json({ predictions: predictionList });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch predictions' });
    }
});

// ==================== FESTIVALS ====================
app.get('/api/festivals', authenticateToken, (req, res) => {
    const currentMonth = new Date().getMonth() + 1;
    const upcomingFestivals = Object.entries(festivals).map(([id, festival]) => {
        let monthsUntil = festival.month - currentMonth;
        if (monthsUntil < 0) monthsUntil += 12;
        return { id, ...festival, monthsUntil, suggestedBudgetIncrease: `${Math.round((festival.budgetMultiplier - 1) * 100)}%` };
    }).filter(f => f.monthsUntil <= 3).sort((a, b) => a.monthsUntil - b.monthsUntil);
    
    res.json({ festivals: upcomingFestivals });
});

app.get('/api/festival/:id', authenticateToken, async (req, res) => {
    const festival = festivals[req.params.id];
    if (!festival) return res.status(404).json({ error: 'Festival not found' });
    
    const { data: user } = await supabase.from('users').select('monthly_budget').eq('email', req.user.email).single();
    const estimatedCost = Math.round(user.monthly_budget * festival.budgetMultiplier);
    
    // Generate buy links for festival items
    const itemLinks = festival.essentialItems.map(item => ({
        item,
        buyLinks: Object.fromEntries(Object.entries(shoppingPlatforms).map(([key, platform]) => [key, platform.searchUrl + encodeURIComponent(item)]))
    }));
    
    res.json({ festival, estimatedCost, itemLinks, recommendation: `Start saving ₹${Math.round((estimatedCost - user.monthly_budget) / 2)} per month` });
});

// ==================== BUDGET PLANNING ====================
app.get('/api/budget-plan', authenticateToken, async (req, res) => {
    try {
        const { data: user } = await supabase.from('users').select('id, monthly_budget').eq('email', req.user.email).single();
        const startOfMonth = new Date(); startOfMonth.setDate(1); startOfMonth.setHours(0, 0, 0, 0);
        
        const { data: purchases } = await supabase.from('purchases').select('total_amount')
            .eq('user_id', user.id).gte('purchase_date', startOfMonth.toISOString());
        
        const thisMonthSpent = purchases?.reduce((sum, p) => sum + parseFloat(p.total_amount), 0) || 0;
        const remainingBudget = user.monthly_budget - thisMonthSpent;
        const today = new Date();
        const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
        const daysRemaining = daysInMonth - today.getDate();
        const dailyBudget = Math.round(remainingBudget / Math.max(daysRemaining, 1));
        
        res.json({
            monthlyBudget: user.monthly_budget, thisMonthSpent: Math.round(thisMonthSpent),
            remainingBudget: Math.round(remainingBudget), dailyBudget, daysRemaining,
            spendingProgress: Math.round((thisMonthSpent / user.monthly_budget) * 100)
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch budget plan' });
    }
});

// ==================== REMINDERS ====================
app.get('/api/reminders', authenticateToken, async (req, res) => {
    try {
        const reminders = [];
        const { data: user } = await supabase.from('users').select('id').eq('email', req.user.email).single();
        
        const { data: inventory } = await supabase.from('inventory').select('*').eq('user_id', user.id);
        const today = new Date();
        
        (inventory || []).forEach(item => {
            const expiry = new Date(item.expiry_date);
            const daysUntilExpiry = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
            
            if (daysUntilExpiry <= 0) {
                reminders.push({ type: 'expired', priority: 'high', message: `${item.item_name} has expired!` });
            } else if (daysUntilExpiry <= 3) {
                reminders.push({ type: 'expiry', priority: 'high', message: `${item.item_name} expires in ${daysUntilExpiry} day(s)!` });
            } else if (daysUntilExpiry <= 7) {
                reminders.push({ type: 'expiry', priority: 'medium', message: `${item.item_name} expires in ${daysUntilExpiry} days.` });
            }
            
            if (item.remaining <= item.quantity * 0.2) {
                reminders.push({ type: 'low-stock', priority: 'medium', message: `${item.item_name} is running low (${item.remaining} ${item.unit} left).` });
            }
        });
        
        const { data: predictions } = await supabase.from('predictions').select('*').eq('user_id', user.id);
        (predictions || []).forEach(p => {
            const lastPurchase = new Date(p.last_purchase);
            const daysSince = Math.ceil((today - lastPurchase) / (1000 * 60 * 60 * 24));
            if (daysSince >= p.purchase_frequency) {
                reminders.push({
                    type: 'restock',
                    priority: daysSince > p.purchase_frequency + 3 ? 'high' : 'medium',
                    message: `Time to restock ${p.item_name}. Last purchased ${daysSince} days ago.`,
                    buyLink: shoppingPlatforms.bigbasket.searchUrl + encodeURIComponent(p.item_name)
                });
            }
        });
        
        reminders.sort((a, b) => ({ high: 0, medium: 1, low: 2 }[a.priority] - { high: 0, medium: 1, low: 2 }[b.priority]));
        res.json({ reminders });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch reminders' });
    }
});

// ==================== DASHBOARD STATS ====================
app.get('/api/dashboard-stats', authenticateToken, async (req, res) => {
    try {
        const { data: user } = await supabase.from('users').select('id, monthly_budget').eq('email', req.user.email).single();
        const startOfMonth = new Date(); startOfMonth.setDate(1); startOfMonth.setHours(0, 0, 0, 0);
        
        const { data: purchases } = await supabase.from('purchases').select('total_amount').eq('user_id', user.id).gte('purchase_date', startOfMonth.toISOString());
        const { data: allPurchases } = await supabase.from('purchases').select('total_amount').eq('user_id', user.id);
        const { data: inventory } = await supabase.from('inventory').select('*').eq('user_id', user.id);
        
        const thisMonthSpent = purchases?.reduce((sum, p) => sum + parseFloat(p.total_amount), 0) || 0;
        const lifetimeSpent = allPurchases?.reduce((sum, p) => sum + parseFloat(p.total_amount), 0) || 0;
        
        const today = new Date();
        let expiringCount = 0;
        (inventory || []).forEach(item => {
            const expiry = new Date(item.expiry_date);
            const daysUntilExpiry = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
            if (daysUntilExpiry <= 7 && daysUntilExpiry > 0) expiringCount++;
        });
        
        res.json({
            budget: {
                monthly: user.monthly_budget, spent: Math.round(thisMonthSpent),
                remaining: Math.round(user.monthly_budget - thisMonthSpent),
                percentage: Math.round((thisMonthSpent / user.monthly_budget) * 100)
            },
            inventory: { totalItems: inventory?.length || 0, expiringCount },
            purchases: { thisMonthCount: purchases?.length || 0, lifetimeSpent: Math.round(lifetimeSpent) }
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
});

// ==================== SHOPPING LIST GENERATOR ====================
app.get('/api/shopping-list', authenticateToken, async (req, res) => {
    try {
        const { data: user } = await supabase.from('users').select('id').eq('email', req.user.email).single();
        const { data: predictions } = await supabase.from('predictions').select('*').eq('user_id', user.id);
        const { data: inventory } = await supabase.from('inventory').select('*').eq('user_id', user.id);
        
        const today = new Date();
        const shoppingList = [];
        
        // Items needed based on predictions
        (predictions || []).forEach(p => {
            const lastPurchase = new Date(p.last_purchase);
            const daysSince = Math.ceil((today - lastPurchase) / (1000 * 60 * 60 * 24));
            if (daysSince >= p.purchase_frequency - 3) {
                shoppingList.push({
                    item: p.item_name,
                    quantity: p.avg_quantity,
                    unit: p.unit,
                    reason: 'Based on purchase history',
                    urgency: daysSince >= p.purchase_frequency ? 'high' : 'medium',
                    buyLinks: Object.fromEntries(Object.entries(shoppingPlatforms).map(([key, platform]) => [key, platform.searchUrl + encodeURIComponent(p.item_name)]))
                });
            }
        });
        
        // Low stock items
        (inventory || []).forEach(item => {
            if (item.remaining <= item.quantity * 0.2) {
                const existingItem = shoppingList.find(i => i.item.toLowerCase() === item.item_name.toLowerCase());
                if (!existingItem) {
                    shoppingList.push({
                        item: item.item_name,
                        quantity: item.quantity - item.remaining,
                        unit: item.unit,
                        reason: 'Low stock',
                        urgency: 'medium',
                        buyLinks: Object.fromEntries(Object.entries(shoppingPlatforms).map(([key, platform]) => [key, platform.searchUrl + encodeURIComponent(item.item_name)]))
                    });
                }
            }
        });
        
        shoppingList.sort((a, b) => ({ high: 0, medium: 1, low: 2 }[a.urgency] - { high: 0, medium: 1, low: 2 }[b.urgency]));
        
        res.json({ shoppingList });
    } catch (error) {
        res.status(500).json({ error: 'Failed to generate shopping list' });
    }
});

// ==================== START SERVER ====================
app.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════════════════════════╗
║     🛒 Smart Shopping Assistant (Live Search Edition) 🛒      ║
╠═══════════════════════════════════════════════════════════════╣
║  Server running at: http://localhost:${PORT}                     ║
║  Database: Supabase PostgreSQL                                 ║
║  Search: Real-time links to shopping platforms                 ║
╠═══════════════════════════════════════════════════════════════╣
║  Supported Platforms:                                          ║
║  🛒 Amazon India    🛍️ Flipkart      🧺 BigBasket             ║
║  🏪 JioMart         📦 DMart         ⚡ Blinkit                ║
║  🚀 Zepto           🍊 Swiggy Instamart                        ║
╠═══════════════════════════════════════════════════════════════╣
║  Categories: Vegetables, Fruits, Dairy, Staples, Spices,       ║
║  Beverages, Snacks, Cleaning, Personal Care, Stationery & more ║
╚═══════════════════════════════════════════════════════════════╝
    `);
});
