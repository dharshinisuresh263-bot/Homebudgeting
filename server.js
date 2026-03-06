const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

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

// Data directories
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);

// Helper functions for data persistence
const readData = (file) => {
    const filePath = path.join(dataDir, file);
    if (!fs.existsSync(filePath)) return {};
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
};

const writeData = (file, data) => {
    fs.writeFileSync(path.join(dataDir, file), JSON.stringify(data, null, 2));
};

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
        { platform: 'dmart', name: 'Govardhan Milk 1L', price: 54, rating: 4.2, inStock: true, brand: 'Govardhan', category: 'dairy', shelfLife: 7, unit: '1L' },
        { platform: 'blinkit', name: 'Country Delight Milk 1L', price: 72, rating: 4.7, inStock: true, brand: 'Country Delight', category: 'dairy', shelfLife: 7, unit: '1L' }
    ],
    'eggs': [
        { platform: 'amazon', name: 'Fresho Farm Eggs 12pcs', price: 89, rating: 4.4, inStock: true, brand: 'Fresho', category: 'dairy', shelfLife: 21, unit: '12pcs' },
        { platform: 'flipkart', name: 'Eggoz White Eggs 12pcs', price: 95, rating: 4.5, inStock: true, brand: 'Eggoz', category: 'dairy', shelfLife: 21, unit: '12pcs' },
        { platform: 'bigbasket', name: 'BB Popular Eggs 12pcs', price: 78, rating: 4.3, inStock: true, brand: 'BB Popular', category: 'dairy', shelfLife: 21, unit: '12pcs' },
        { platform: 'jiomart', name: 'Farm Fresh Eggs 12pcs', price: 82, rating: 4.2, inStock: true, brand: 'Farm Fresh', category: 'dairy', shelfLife: 21, unit: '12pcs' },
        { platform: 'dmart', name: 'Brown Eggs 12pcs', price: 110, rating: 4.6, inStock: true, brand: 'DMart', category: 'dairy', shelfLife: 21, unit: '12pcs' },
        { platform: 'blinkit', name: 'Country Delight Eggs 12pcs', price: 99, rating: 4.7, inStock: true, brand: 'Country Delight', category: 'dairy', shelfLife: 21, unit: '12pcs' }
    ],
    'butter': [
        { platform: 'amazon', name: 'Amul Butter 500g', price: 270, rating: 4.8, inStock: true, brand: 'Amul', category: 'dairy', shelfLife: 90, unit: '500g' },
        { platform: 'flipkart', name: 'Britannia Butter 500g', price: 265, rating: 4.5, inStock: true, brand: 'Britannia', category: 'dairy', shelfLife: 90, unit: '500g' },
        { platform: 'bigbasket', name: 'Mother Dairy Butter 500g', price: 255, rating: 4.4, inStock: true, brand: 'Mother Dairy', category: 'dairy', shelfLife: 90, unit: '500g' },
        { platform: 'jiomart', name: 'Amul Butter 200g', price: 108, rating: 4.6, inStock: true, brand: 'Amul', category: 'dairy', shelfLife: 90, unit: '200g' },
        { platform: 'dmart', name: 'Nandini Butter 500g', price: 248, rating: 4.3, inStock: true, brand: 'Nandini', category: 'dairy', shelfLife: 90, unit: '500g' },
        { platform: 'blinkit', name: 'Amul Butter 100g', price: 56, rating: 4.7, inStock: true, brand: 'Amul', category: 'dairy', shelfLife: 90, unit: '100g' }
    ],
    'paneer': [
        { platform: 'amazon', name: 'Amul Fresh Paneer 200g', price: 95, rating: 4.5, inStock: true, brand: 'Amul', category: 'dairy', shelfLife: 7, unit: '200g' },
        { platform: 'flipkart', name: 'Mother Dairy Paneer 200g', price: 90, rating: 4.4, inStock: true, brand: 'Mother Dairy', category: 'dairy', shelfLife: 7, unit: '200g' },
        { platform: 'bigbasket', name: 'Fresho Paneer 200g', price: 85, rating: 4.3, inStock: true, brand: 'Fresho', category: 'dairy', shelfLife: 7, unit: '200g' },
        { platform: 'jiomart', name: 'Govardhan Paneer 200g', price: 88, rating: 4.2, inStock: true, brand: 'Govardhan', category: 'dairy', shelfLife: 7, unit: '200g' },
        { platform: 'dmart', name: 'Nandini Paneer 200g', price: 82, rating: 4.4, inStock: true, brand: 'Nandini', category: 'dairy', shelfLife: 7, unit: '200g' },
        { platform: 'blinkit', name: 'Country Delight Paneer 200g', price: 99, rating: 4.6, inStock: true, brand: 'Country Delight', category: 'dairy', shelfLife: 7, unit: '200g' }
    ],
    'curd': [
        { platform: 'amazon', name: 'Amul Masti Dahi 400g', price: 42, rating: 4.5, inStock: true, brand: 'Amul', category: 'dairy', shelfLife: 14, unit: '400g' },
        { platform: 'flipkart', name: 'Nestle A+ Dahi 400g', price: 52, rating: 4.3, inStock: true, brand: 'Nestle', category: 'dairy', shelfLife: 14, unit: '400g' },
        { platform: 'bigbasket', name: 'Mother Dairy Dahi 400g', price: 42, rating: 4.4, inStock: true, brand: 'Mother Dairy', category: 'dairy', shelfLife: 14, unit: '400g' },
        { platform: 'jiomart', name: 'Amul Masti Dahi 400g', price: 40, rating: 4.2, inStock: true, brand: 'Amul', category: 'dairy', shelfLife: 14, unit: '400g' },
        { platform: 'dmart', name: 'Nandini Dahi 500g', price: 38, rating: 4.3, inStock: true, brand: 'Nandini', category: 'dairy', shelfLife: 14, unit: '500g' },
        { platform: 'blinkit', name: 'Milky Mist Curd 400g', price: 48, rating: 4.5, inStock: true, brand: 'Milky Mist', category: 'dairy', shelfLife: 14, unit: '400g' }
    ],
    // STAPLES
    'rice': [
        { platform: 'amazon', name: 'India Gate Basmati 5kg', price: 625, rating: 4.6, inStock: true, brand: 'India Gate', category: 'staples', shelfLife: 365, unit: '5kg' },
        { platform: 'flipkart', name: 'Fortune Rozana Basmati 5kg', price: 445, rating: 4.4, inStock: true, brand: 'Fortune', category: 'staples', shelfLife: 365, unit: '5kg' },
        { platform: 'bigbasket', name: 'BB Royal Basmati 5kg', price: 399, rating: 4.3, inStock: true, brand: 'BB Royal', category: 'staples', shelfLife: 365, unit: '5kg' },
        { platform: 'jiomart', name: 'Daawat Rozana Basmati 5kg', price: 420, rating: 4.5, inStock: true, brand: 'Daawat', category: 'staples', shelfLife: 365, unit: '5kg' },
        { platform: 'dmart', name: 'DMart Basmati Rice 5kg', price: 375, rating: 4.2, inStock: true, brand: 'DMart', category: 'staples', shelfLife: 365, unit: '5kg' },
        { platform: 'blinkit', name: 'Kohinoor Basmati 1kg', price: 165, rating: 4.5, inStock: true, brand: 'Kohinoor', category: 'staples', shelfLife: 365, unit: '1kg' }
    ],
    'atta': [
        { platform: 'amazon', name: 'Aashirvaad Atta 10kg', price: 485, rating: 4.7, inStock: true, brand: 'Aashirvaad', category: 'staples', shelfLife: 180, unit: '10kg' },
        { platform: 'flipkart', name: 'Fortune Chakki Atta 10kg', price: 455, rating: 4.5, inStock: true, brand: 'Fortune', category: 'staples', shelfLife: 180, unit: '10kg' },
        { platform: 'bigbasket', name: 'BB Royal Atta 10kg', price: 415, rating: 4.4, inStock: true, brand: 'BB Royal', category: 'staples', shelfLife: 180, unit: '10kg' },
        { platform: 'jiomart', name: 'Pillsbury Atta 10kg', price: 445, rating: 4.3, inStock: true, brand: 'Pillsbury', category: 'staples', shelfLife: 180, unit: '10kg' },
        { platform: 'dmart', name: 'DMart Atta 10kg', price: 389, rating: 4.2, inStock: true, brand: 'DMart', category: 'staples', shelfLife: 180, unit: '10kg' },
        { platform: 'blinkit', name: 'Aashirvaad Atta 5kg', price: 265, rating: 4.6, inStock: true, brand: 'Aashirvaad', category: 'staples', shelfLife: 180, unit: '5kg' }
    ],
    'dal': [
        { platform: 'amazon', name: 'Tata Toor Dal 1kg', price: 165, rating: 4.5, inStock: true, brand: 'Tata', category: 'staples', shelfLife: 180, unit: '1kg' },
        { platform: 'flipkart', name: 'Fortune Chana Dal 1kg', price: 115, rating: 4.3, inStock: true, brand: 'Fortune', category: 'staples', shelfLife: 180, unit: '1kg' },
        { platform: 'bigbasket', name: 'BB Popular Moong Dal 1kg', price: 145, rating: 4.4, inStock: true, brand: 'BB Popular', category: 'staples', shelfLife: 180, unit: '1kg' },
        { platform: 'jiomart', name: 'Organic Toor Dal 1kg', price: 175, rating: 4.6, inStock: true, brand: 'Organic', category: 'staples', shelfLife: 180, unit: '1kg' },
        { platform: 'dmart', name: 'DMart Toor Dal 1kg', price: 142, rating: 4.2, inStock: true, brand: 'DMart', category: 'staples', shelfLife: 180, unit: '1kg' },
        { platform: 'blinkit', name: 'Tata Masoor Dal 1kg', price: 125, rating: 4.4, inStock: true, brand: 'Tata', category: 'staples', shelfLife: 180, unit: '1kg' }
    ],
    'sugar': [
        { platform: 'amazon', name: 'Trust Classic Sugar 5kg', price: 245, rating: 4.4, inStock: true, brand: 'Trust', category: 'staples', shelfLife: 730, unit: '5kg' },
        { platform: 'flipkart', name: 'Madhur Sugar 5kg', price: 235, rating: 4.3, inStock: true, brand: 'Madhur', category: 'staples', shelfLife: 730, unit: '5kg' },
        { platform: 'bigbasket', name: 'BB Popular Sugar 5kg', price: 225, rating: 4.2, inStock: true, brand: 'BB Popular', category: 'staples', shelfLife: 730, unit: '5kg' },
        { platform: 'jiomart', name: 'Uttam Sugar 5kg', price: 228, rating: 4.3, inStock: true, brand: 'Uttam', category: 'staples', shelfLife: 730, unit: '5kg' },
        { platform: 'dmart', name: 'DMart Sugar 5kg', price: 215, rating: 4.1, inStock: true, brand: 'DMart', category: 'staples', shelfLife: 730, unit: '5kg' },
        { platform: 'blinkit', name: 'Trust Sugar 1kg', price: 52, rating: 4.4, inStock: true, brand: 'Trust', category: 'staples', shelfLife: 730, unit: '1kg' }
    ],
    'oil': [
        { platform: 'amazon', name: 'Fortune Sunflower Oil 5L', price: 725, rating: 4.5, inStock: true, brand: 'Fortune', category: 'staples', shelfLife: 365, unit: '5L' },
        { platform: 'flipkart', name: 'Saffola Gold Oil 5L', price: 895, rating: 4.6, inStock: true, brand: 'Saffola', category: 'staples', shelfLife: 365, unit: '5L' },
        { platform: 'bigbasket', name: 'BB Sunflower Oil 5L', price: 685, rating: 4.3, inStock: true, brand: 'BB', category: 'staples', shelfLife: 365, unit: '5L' },
        { platform: 'jiomart', name: 'Freedom Sunflower Oil 5L', price: 665, rating: 4.4, inStock: true, brand: 'Freedom', category: 'staples', shelfLife: 365, unit: '5L' },
        { platform: 'dmart', name: 'DMart Sunflower Oil 5L', price: 625, rating: 4.2, inStock: true, brand: 'DMart', category: 'staples', shelfLife: 365, unit: '5L' },
        { platform: 'blinkit', name: 'Fortune Oil 1L Pouch', price: 145, rating: 4.5, inStock: true, brand: 'Fortune', category: 'staples', shelfLife: 365, unit: '1L' }
    ],
    'salt': [
        { platform: 'amazon', name: 'Tata Salt 1kg', price: 28, rating: 4.6, inStock: true, brand: 'Tata', category: 'staples', shelfLife: 1095, unit: '1kg' },
        { platform: 'flipkart', name: 'Catch Salt 1kg', price: 25, rating: 4.3, inStock: true, brand: 'Catch', category: 'staples', shelfLife: 1095, unit: '1kg' },
        { platform: 'bigbasket', name: 'Aashirvaad Salt 1kg', price: 26, rating: 4.4, inStock: true, brand: 'Aashirvaad', category: 'staples', shelfLife: 1095, unit: '1kg' },
        { platform: 'jiomart', name: 'Tata Rock Salt 1kg', price: 45, rating: 4.5, inStock: true, brand: 'Tata', category: 'staples', shelfLife: 1095, unit: '1kg' },
        { platform: 'dmart', name: 'Saffola Salt 1kg', price: 35, rating: 4.2, inStock: true, brand: 'Saffola', category: 'staples', shelfLife: 1095, unit: '1kg' },
        { platform: 'blinkit', name: 'Tata Salt 1kg', price: 28, rating: 4.5, inStock: true, brand: 'Tata', category: 'staples', shelfLife: 1095, unit: '1kg' }
    ],
    // BREAD & BAKERY
    'bread': [
        { platform: 'amazon', name: 'Britannia Brown Bread 400g', price: 45, rating: 4.4, inStock: true, brand: 'Britannia', category: 'bakery', shelfLife: 5, unit: '400g' },
        { platform: 'flipkart', name: 'Modern White Bread 400g', price: 38, rating: 4.2, inStock: true, brand: 'Modern', category: 'bakery', shelfLife: 5, unit: '400g' },
        { platform: 'bigbasket', name: 'BB Multigrain Bread 400g', price: 52, rating: 4.5, inStock: true, brand: 'BB', category: 'bakery', shelfLife: 5, unit: '400g' },
        { platform: 'jiomart', name: 'Harvest Gold Bread 450g', price: 42, rating: 4.3, inStock: true, brand: 'Harvest Gold', category: 'bakery', shelfLife: 5, unit: '450g' },
        { platform: 'dmart', name: 'English Oven Bread 400g', price: 35, rating: 4.1, inStock: true, brand: 'English Oven', category: 'bakery', shelfLife: 5, unit: '400g' },
        { platform: 'blinkit', name: 'Britannia Milk Bread 400g', price: 48, rating: 4.4, inStock: true, brand: 'Britannia', category: 'bakery', shelfLife: 5, unit: '400g' }
    ],
    // BEVERAGES
    'tea': [
        { platform: 'amazon', name: 'Tata Tea Premium 1kg', price: 485, rating: 4.6, inStock: true, brand: 'Tata', category: 'beverages', shelfLife: 365, unit: '1kg' },
        { platform: 'flipkart', name: 'Brooke Bond Red Label 1kg', price: 465, rating: 4.5, inStock: true, brand: 'Brooke Bond', category: 'beverages', shelfLife: 365, unit: '1kg' },
        { platform: 'bigbasket', name: 'Wagh Bakri Tea 1kg', price: 445, rating: 4.4, inStock: true, brand: 'Wagh Bakri', category: 'beverages', shelfLife: 365, unit: '1kg' },
        { platform: 'jiomart', name: 'Taj Mahal Tea 1kg', price: 525, rating: 4.7, inStock: true, brand: 'Taj Mahal', category: 'beverages', shelfLife: 365, unit: '1kg' },
        { platform: 'dmart', name: 'Society Tea 1kg', price: 425, rating: 4.2, inStock: true, brand: 'Society', category: 'beverages', shelfLife: 365, unit: '1kg' },
        { platform: 'blinkit', name: 'Tata Tea Gold 500g', price: 285, rating: 4.5, inStock: true, brand: 'Tata', category: 'beverages', shelfLife: 365, unit: '500g' }
    ],
    'coffee': [
        { platform: 'amazon', name: 'Nescafe Classic 200g', price: 545, rating: 4.6, inStock: true, brand: 'Nescafe', category: 'beverages', shelfLife: 365, unit: '200g' },
        { platform: 'flipkart', name: 'Bru Instant Coffee 200g', price: 425, rating: 4.4, inStock: true, brand: 'Bru', category: 'beverages', shelfLife: 365, unit: '200g' },
        { platform: 'bigbasket', name: 'Continental Coffee 200g', price: 395, rating: 4.3, inStock: true, brand: 'Continental', category: 'beverages', shelfLife: 365, unit: '200g' },
        { platform: 'jiomart', name: 'Sunrise Coffee 200g', price: 365, rating: 4.2, inStock: true, brand: 'Sunrise', category: 'beverages', shelfLife: 365, unit: '200g' },
        { platform: 'dmart', name: 'Nescafe Classic 100g', price: 285, rating: 4.4, inStock: true, brand: 'Nescafe', category: 'beverages', shelfLife: 365, unit: '100g' },
        { platform: 'blinkit', name: 'Nescafe Gold 100g', price: 575, rating: 4.7, inStock: true, brand: 'Nescafe', category: 'beverages', shelfLife: 365, unit: '100g' }
    ],
    // CLEANING
    'detergent': [
        { platform: 'amazon', name: 'Surf Excel Matic 4kg', price: 899, rating: 4.7, inStock: true, brand: 'Surf Excel', category: 'cleaning', shelfLife: 730, unit: '4kg' },
        { platform: 'flipkart', name: 'Ariel Matic 4kg', price: 925, rating: 4.6, inStock: true, brand: 'Ariel', category: 'cleaning', shelfLife: 730, unit: '4kg' },
        { platform: 'bigbasket', name: 'Tide Plus 4kg', price: 675, rating: 4.4, inStock: true, brand: 'Tide', category: 'cleaning', shelfLife: 730, unit: '4kg' },
        { platform: 'jiomart', name: 'Rin Advanced 4kg', price: 599, rating: 4.3, inStock: true, brand: 'Rin', category: 'cleaning', shelfLife: 730, unit: '4kg' },
        { platform: 'dmart', name: 'Wheel Detergent 3kg', price: 325, rating: 4.2, inStock: true, brand: 'Wheel', category: 'cleaning', shelfLife: 730, unit: '3kg' },
        { platform: 'blinkit', name: 'Surf Excel Easy Wash 1.5kg', price: 245, rating: 4.5, inStock: true, brand: 'Surf Excel', category: 'cleaning', shelfLife: 730, unit: '1.5kg' }
    ],
    'dishwash': [
        { platform: 'amazon', name: 'Vim Dishwash Gel 750ml', price: 135, rating: 4.5, inStock: true, brand: 'Vim', category: 'cleaning', shelfLife: 730, unit: '750ml' },
        { platform: 'flipkart', name: 'Pril Dishwash Gel 750ml', price: 145, rating: 4.4, inStock: true, brand: 'Pril', category: 'cleaning', shelfLife: 730, unit: '750ml' },
        { platform: 'bigbasket', name: 'Vim Liquid 750ml', price: 130, rating: 4.3, inStock: true, brand: 'Vim', category: 'cleaning', shelfLife: 730, unit: '750ml' },
        { platform: 'jiomart', name: 'Exo Dishwash Bar 700g', price: 85, rating: 4.2, inStock: true, brand: 'Exo', category: 'cleaning', shelfLife: 730, unit: '700g' },
        { platform: 'dmart', name: 'Vim Bar 600g', price: 58, rating: 4.1, inStock: true, brand: 'Vim', category: 'cleaning', shelfLife: 730, unit: '600g' },
        { platform: 'blinkit', name: 'Vim Gel 500ml', price: 99, rating: 4.4, inStock: true, brand: 'Vim', category: 'cleaning', shelfLife: 730, unit: '500ml' }
    ],
    // PERSONAL CARE
    'shampoo': [
        { platform: 'amazon', name: 'Head & Shoulders 650ml', price: 425, rating: 4.6, inStock: true, brand: 'Head & Shoulders', category: 'personal', shelfLife: 730, unit: '650ml' },
        { platform: 'flipkart', name: 'Dove Shampoo 650ml', price: 445, rating: 4.5, inStock: true, brand: 'Dove', category: 'personal', shelfLife: 730, unit: '650ml' },
        { platform: 'bigbasket', name: 'Clinic Plus 650ml', price: 335, rating: 4.3, inStock: true, brand: 'Clinic Plus', category: 'personal', shelfLife: 730, unit: '650ml' },
        { platform: 'jiomart', name: 'Pantene Shampoo 650ml', price: 399, rating: 4.4, inStock: true, brand: 'Pantene', category: 'personal', shelfLife: 730, unit: '650ml' },
        { platform: 'dmart', name: 'Sunsilk Shampoo 650ml', price: 325, rating: 4.2, inStock: true, brand: 'Sunsilk', category: 'personal', shelfLife: 730, unit: '650ml' },
        { platform: 'blinkit', name: 'Tresemme Shampoo 580ml', price: 475, rating: 4.5, inStock: true, brand: 'Tresemme', category: 'personal', shelfLife: 730, unit: '580ml' }
    ],
    'soap': [
        { platform: 'amazon', name: 'Dettol Soap 125g 4-Pack', price: 199, rating: 4.6, inStock: true, brand: 'Dettol', category: 'personal', shelfLife: 1095, unit: '4x125g' },
        { platform: 'flipkart', name: 'Dove Soap 100g 4-Pack', price: 245, rating: 4.7, inStock: true, brand: 'Dove', category: 'personal', shelfLife: 1095, unit: '4x100g' },
        { platform: 'bigbasket', name: 'Lux Soap 150g 4-Pack', price: 175, rating: 4.4, inStock: true, brand: 'Lux', category: 'personal', shelfLife: 1095, unit: '4x150g' },
        { platform: 'jiomart', name: 'Lifebuoy Soap 125g 4-Pack', price: 155, rating: 4.3, inStock: true, brand: 'Lifebuoy', category: 'personal', shelfLife: 1095, unit: '4x125g' },
        { platform: 'dmart', name: 'Santoor Soap 150g 4-Pack', price: 165, rating: 4.2, inStock: true, brand: 'Santoor', category: 'personal', shelfLife: 1095, unit: '4x150g' },
        { platform: 'blinkit', name: 'Pears Soap 125g 3-Pack', price: 285, rating: 4.5, inStock: true, brand: 'Pears', category: 'personal', shelfLife: 1095, unit: '3x125g' }
    ],
    'toothpaste': [
        { platform: 'amazon', name: 'Colgate MaxFresh 300g', price: 185, rating: 4.5, inStock: true, brand: 'Colgate', category: 'personal', shelfLife: 730, unit: '300g' },
        { platform: 'flipkart', name: 'Pepsodent Germicheck 300g', price: 145, rating: 4.3, inStock: true, brand: 'Pepsodent', category: 'personal', shelfLife: 730, unit: '300g' },
        { platform: 'bigbasket', name: 'Closeup Ever Fresh 300g', price: 155, rating: 4.4, inStock: true, brand: 'Closeup', category: 'personal', shelfLife: 730, unit: '300g' },
        { platform: 'jiomart', name: 'Sensodyne 150g', price: 225, rating: 4.6, inStock: true, brand: 'Sensodyne', category: 'personal', shelfLife: 730, unit: '150g' },
        { platform: 'dmart', name: 'Colgate Strong Teeth 300g', price: 135, rating: 4.2, inStock: true, brand: 'Colgate', category: 'personal', shelfLife: 730, unit: '300g' },
        { platform: 'blinkit', name: 'Oral-B Pro Health 140g', price: 175, rating: 4.5, inStock: true, brand: 'Oral-B', category: 'personal', shelfLife: 730, unit: '140g' }
    ],
    // SNACKS
    'biscuits': [
        { platform: 'amazon', name: 'Parle-G 800g Pack', price: 85, rating: 4.6, inStock: true, brand: 'Parle', category: 'snacks', shelfLife: 180, unit: '800g' },
        { platform: 'flipkart', name: 'Britannia Good Day 600g', price: 145, rating: 4.5, inStock: true, brand: 'Britannia', category: 'snacks', shelfLife: 180, unit: '600g' },
        { platform: 'bigbasket', name: 'Sunfeast Marie Light 600g', price: 95, rating: 4.3, inStock: true, brand: 'Sunfeast', category: 'snacks', shelfLife: 180, unit: '600g' },
        { platform: 'jiomart', name: 'McVities Digestive 400g', price: 165, rating: 4.4, inStock: true, brand: 'McVities', category: 'snacks', shelfLife: 180, unit: '400g' },
        { platform: 'dmart', name: 'Parle Krack Jack 400g', price: 55, rating: 4.2, inStock: true, brand: 'Parle', category: 'snacks', shelfLife: 180, unit: '400g' },
        { platform: 'blinkit', name: 'Oreo 300g', price: 99, rating: 4.6, inStock: true, brand: 'Oreo', category: 'snacks', shelfLife: 180, unit: '300g' }
    ],
    'noodles': [
        { platform: 'amazon', name: 'Maggi 2-Min Noodles 12-Pack', price: 168, rating: 4.6, inStock: true, brand: 'Maggi', category: 'instant', shelfLife: 270, unit: '12 packs' },
        { platform: 'flipkart', name: 'Yippee Noodles 12-Pack', price: 156, rating: 4.4, inStock: true, brand: 'Yippee', category: 'instant', shelfLife: 270, unit: '12 packs' },
        { platform: 'bigbasket', name: 'Top Ramen 10-Pack', price: 135, rating: 4.3, inStock: true, brand: 'Top Ramen', category: 'instant', shelfLife: 270, unit: '10 packs' },
        { platform: 'jiomart', name: 'Chings Noodles 10-Pack', price: 145, rating: 4.2, inStock: true, brand: 'Chings', category: 'instant', shelfLife: 270, unit: '10 packs' },
        { platform: 'dmart', name: 'Maggi 4-Pack', price: 56, rating: 4.5, inStock: true, brand: 'Maggi', category: 'instant', shelfLife: 270, unit: '4 packs' },
        { platform: 'blinkit', name: 'Maggi 6-Pack', price: 84, rating: 4.6, inStock: true, brand: 'Maggi', category: 'instant', shelfLife: 270, unit: '6 packs' }
    ]
};

// ==================== FESTIVAL DATABASE ====================
const festivalDatabase = {
    'diwali': {
        name: 'Diwali',
        month: 10, // October-November
        essentialItems: ['oil', 'sugar', 'rice', 'dal', 'ghee', 'dry fruits', 'sweets', 'diyas', 'crackers'],
        budgetMultiplier: 2.5,
        description: 'Festival of Lights - Stock up on sweets, dry fruits, and gift items'
    },
    'holi': {
        name: 'Holi',
        month: 3,
        essentialItems: ['colors', 'thandai', 'sweets', 'snacks', 'cold drinks'],
        budgetMultiplier: 1.5,
        description: 'Festival of Colors - Colors, sweets, and celebration items'
    },
    'eid': {
        name: 'Eid',
        month: 0, // Variable
        essentialItems: ['meat', 'rice', 'spices', 'dry fruits', 'sweets', 'vermicelli'],
        budgetMultiplier: 2.0,
        description: 'Stock up on meat, biryani ingredients, and sweets'
    },
    'christmas': {
        name: 'Christmas',
        month: 12,
        essentialItems: ['cake ingredients', 'wine', 'chocolates', 'decorations', 'gifts'],
        budgetMultiplier: 1.8,
        description: 'Christmas celebration - Cakes, chocolates, and gifts'
    },
    'pongal': {
        name: 'Pongal',
        month: 1,
        essentialItems: ['rice', 'jaggery', 'milk', 'sugarcane', 'turmeric'],
        budgetMultiplier: 1.5,
        description: 'Harvest festival - Rice, jaggery, and traditional items'
    },
    'navratri': {
        name: 'Navratri',
        month: 9,
        essentialItems: ['fruits', 'kuttu atta', 'sabudana', 'rock salt', 'potatoes'],
        budgetMultiplier: 1.3,
        description: 'Fasting festival - Special fasting ingredients'
    },
    'onam': {
        name: 'Onam',
        month: 8,
        essentialItems: ['rice', 'coconut', 'banana', 'vegetables', 'payasam ingredients'],
        budgetMultiplier: 1.5,
        description: 'Kerala harvest festival - Sadhya ingredients'
    }
};

// ==================== CARD OFFERS DATABASE ====================
const cardOffers = {
    'hdfc': {
        name: 'HDFC Bank',
        offers: [
            { platform: 'amazon', discount: 10, maxDiscount: 1500, minPurchase: 3000 },
            { platform: 'bigbasket', discount: 15, maxDiscount: 300, minPurchase: 1000 },
            { platform: 'flipkart', discount: 10, maxDiscount: 1000, minPurchase: 2500 }
        ]
    },
    'icici': {
        name: 'ICICI Bank',
        offers: [
            { platform: 'amazon', discount: 10, maxDiscount: 1250, minPurchase: 2500 },
            { platform: 'jiomart', discount: 15, maxDiscount: 500, minPurchase: 1500 },
            { platform: 'dmart', discount: 5, maxDiscount: 200, minPurchase: 1000 }
        ]
    },
    'sbi': {
        name: 'SBI Card',
        offers: [
            { platform: 'bigbasket', discount: 10, maxDiscount: 250, minPurchase: 1000 },
            { platform: 'blinkit', discount: 15, maxDiscount: 150, minPurchase: 500 },
            { platform: 'amazon', discount: 5, maxDiscount: 750, minPurchase: 2000 }
        ]
    },
    'axis': {
        name: 'Axis Bank',
        offers: [
            { platform: 'flipkart', discount: 10, maxDiscount: 1500, minPurchase: 3000 },
            { platform: 'bigbasket', discount: 10, maxDiscount: 200, minPurchase: 800 },
            { platform: 'amazon', discount: 5, maxDiscount: 500, minPurchase: 1500 }
        ]
    },
    'kotak': {
        name: 'Kotak Mahindra',
        offers: [
            { platform: 'amazon', discount: 10, maxDiscount: 1000, minPurchase: 2500 },
            { platform: 'jiomart', discount: 10, maxDiscount: 300, minPurchase: 1000 }
        ]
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

// ==================== AUTH ROUTES ====================
app.post('/api/signup', async (req, res) => {
    try {
        const { username, email, password, monthlyBudget, familySize } = req.body;
        console.log('Signup attempt for:', email);
        const users = readData('users.json');
        
        if (users[email]) {
            console.log('Email already exists:', email);
            return res.status(400).json({ error: 'Email already exists' });
        }
        
        const hashedPassword = await bcrypt.hash(password, 10);
        console.log('Password hashed successfully for:', email);
        users[email] = {
            username,
            email,
            password: hashedPassword,
            monthlyBudget: monthlyBudget || 10000,
            familySize: familySize || 2,
            createdAt: new Date().toISOString(),
            cards: [],
            preferences: {
                preferredPlatforms: [],
                preferredBrands: [],
                dietaryRestrictions: []
            }
        };
        
        writeData('users.json', users);
        console.log('User saved to file:', email);
        
        // Initialize user data files
        writeData(`purchases_${email}.json`, { history: [], totalSpent: 0 });
        writeData(`inventory_${email}.json`, { items: [] });
        writeData(`predictions_${email}.json`, { monthlyNeeds: {}, patterns: {} });
        
        const token = jwt.sign({ email, username }, JWT_SECRET, { expiresIn: '7d' });
        console.log('Signup successful for:', email);
        res.json({ token, user: { username, email, monthlyBudget: users[email].monthlyBudget } });
    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({ error: 'Signup failed' });
    }
});

app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log('Login attempt for:', email);
        const users = readData('users.json');
        console.log('Users in database:', Object.keys(users));
        const user = users[email];
        
        if (!user) {
            console.log('User not found:', email);
            return res.status(400).json({ error: 'Invalid credentials' });
        }
        
        const passwordMatch = await bcrypt.compare(password, user.password);
        console.log('Password match:', passwordMatch);
        
        if (!passwordMatch) {
            console.log('Password mismatch for:', email);
            return res.status(400).json({ error: 'Invalid credentials' });
        }
        
        const token = jwt.sign({ email, username: user.username }, JWT_SECRET, { expiresIn: '7d' });
        res.json({ 
            token, 
            user: { 
                username: user.username, 
                email, 
                monthlyBudget: user.monthlyBudget,
                familySize: user.familySize,
                cards: user.cards || []
            } 
        });
    } catch (error) {
        res.status(500).json({ error: 'Login failed' });
    }
});

// ==================== PROFILE ROUTES ====================
app.get('/api/profile', authenticateToken, (req, res) => {
    const users = readData('users.json');
    const user = users[req.user.email];
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    const { password, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);
});

app.put('/api/profile', authenticateToken, (req, res) => {
    const users = readData('users.json');
    const { monthlyBudget, familySize, cards, preferences } = req.body;
    
    if (users[req.user.email]) {
        users[req.user.email] = {
            ...users[req.user.email],
            monthlyBudget: monthlyBudget || users[req.user.email].monthlyBudget,
            familySize: familySize || users[req.user.email].familySize,
            cards: cards || users[req.user.email].cards,
            preferences: preferences || users[req.user.email].preferences
        };
        writeData('users.json', users);
        res.json({ success: true, message: 'Profile updated' });
    } else {
        res.status(404).json({ error: 'User not found' });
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
    
    // Calculate summary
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

// ==================== BRAND COMPARISON ROUTE ====================
app.post('/api/compare-brands', authenticateToken, (req, res) => {
    const { product } = req.body;
    const productData = productDatabase[product.toLowerCase()];
    
    if (!productData) {
        return res.status(404).json({ error: 'Product not found' });
    }
    
    // Group by brand
    const brandComparison = {};
    for (const item of productData) {
        if (!brandComparison[item.brand]) {
            brandComparison[item.brand] = {
                brand: item.brand,
                products: [],
                avgPrice: 0,
                avgRating: 0,
                lowestPrice: Infinity,
                highestRating: 0
            };
        }
        brandComparison[item.brand].products.push(item);
        if (item.price < brandComparison[item.brand].lowestPrice) {
            brandComparison[item.brand].lowestPrice = item.price;
        }
        if (item.rating > brandComparison[item.brand].highestRating) {
            brandComparison[item.brand].highestRating = item.rating;
        }
    }
    
    // Calculate averages
    for (const brand of Object.keys(brandComparison)) {
        const products = brandComparison[brand].products;
        brandComparison[brand].avgPrice = products.reduce((sum, p) => sum + p.price, 0) / products.length;
        brandComparison[brand].avgRating = products.reduce((sum, p) => sum + p.rating, 0) / products.length;
    }
    
    res.json({ product, brands: Object.values(brandComparison) });
});

// ==================== CARD OFFERS ROUTE ====================
app.post('/api/card-offers', authenticateToken, (req, res) => {
    const { cartTotal, platform, userCards } = req.body;
    const applicableOffers = [];
    
    for (const cardId of userCards || []) {
        const cardData = cardOffers[cardId];
        if (cardData) {
            for (const offer of cardData.offers) {
                if ((!platform || offer.platform === platform) && cartTotal >= offer.minPurchase) {
                    const discount = Math.min(cartTotal * (offer.discount / 100), offer.maxDiscount);
                    applicableOffers.push({
                        card: cardData.name,
                        cardId,
                        platform: shoppingPlatforms[offer.platform]?.name || offer.platform,
                        discount: offer.discount,
                        maxDiscount: offer.maxDiscount,
                        minPurchase: offer.minPurchase,
                        actualDiscount: Math.round(discount),
                        finalAmount: Math.round(cartTotal - discount)
                    });
                }
            }
        }
    }
    
    // Sort by actual discount (highest first)
    applicableOffers.sort((a, b) => b.actualDiscount - a.actualDiscount);
    
    res.json({ offers: applicableOffers, bestOffer: applicableOffers[0] || null });
});

// ==================== PURCHASE HISTORY ROUTES ====================
app.post('/api/purchase', authenticateToken, (req, res) => {
    const { items, totalAmount, platform } = req.body;
    const purchaseData = readData(`purchases_${req.user.email}.json`) || { history: [], totalSpent: 0 };
    
    const purchase = {
        id: Date.now(),
        date: new Date().toISOString(),
        items,
        totalAmount,
        platform,
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear()
    };
    
    purchaseData.history.push(purchase);
    purchaseData.totalSpent += totalAmount;
    
    writeData(`purchases_${req.user.email}.json`, purchaseData);
    
    // Update predictions based on purchase
    updatePredictions(req.user.email, items);
    
    res.json({ success: true, purchase });
});

app.get('/api/purchase-history', authenticateToken, (req, res) => {
    const purchaseData = readData(`purchases_${req.user.email}.json`) || { history: [], totalSpent: 0 };
    res.json(purchaseData);
});

// ==================== INVENTORY & EXPIRY TRACKING ====================
app.get('/api/inventory', authenticateToken, (req, res) => {
    const inventory = readData(`inventory_${req.user.email}.json`) || { items: [] };
    
    // Calculate expiry status
    const today = new Date();
    inventory.items = inventory.items.map(item => {
        const expiryDate = new Date(item.expiryDate);
        const daysUntilExpiry = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24));
        return {
            ...item,
            daysUntilExpiry,
            expiryStatus: daysUntilExpiry <= 0 ? 'expired' : daysUntilExpiry <= 7 ? 'expiring-soon' : 'good'
        };
    });
    
    res.json(inventory);
});

app.post('/api/inventory', authenticateToken, (req, res) => {
    const { item, quantity, purchaseDate, expiryDate, unit } = req.body;
    const inventory = readData(`inventory_${req.user.email}.json`) || { items: [] };
    
    const newItem = {
        id: Date.now(),
        item,
        quantity,
        unit,
        purchaseDate: purchaseDate || new Date().toISOString(),
        expiryDate,
        remaining: quantity
    };
    
    inventory.items.push(newItem);
    writeData(`inventory_${req.user.email}.json`, inventory);
    
    res.json({ success: true, item: newItem });
});

app.put('/api/inventory/:id', authenticateToken, (req, res) => {
    const { remaining } = req.body;
    const inventory = readData(`inventory_${req.user.email}.json`) || { items: [] };
    
    const itemIndex = inventory.items.findIndex(item => item.id === parseInt(req.params.id));
    if (itemIndex >= 0) {
        inventory.items[itemIndex].remaining = remaining;
        if (remaining <= 0) {
            inventory.items.splice(itemIndex, 1);
        }
        writeData(`inventory_${req.user.email}.json`, inventory);
        res.json({ success: true });
    } else {
        res.status(404).json({ error: 'Item not found' });
    }
});

app.delete('/api/inventory/:id', authenticateToken, (req, res) => {
    const inventory = readData(`inventory_${req.user.email}.json`) || { items: [] };
    inventory.items = inventory.items.filter(item => item.id !== parseInt(req.params.id));
    writeData(`inventory_${req.user.email}.json`, inventory);
    res.json({ success: true });
});

// ==================== PREDICTIONS & RECOMMENDATIONS ====================
function updatePredictions(email, purchasedItems) {
    const predictions = readData(`predictions_${email}.json`) || { monthlyNeeds: {}, patterns: {} };
    const month = new Date().getMonth() + 1;
    
    for (const item of purchasedItems) {
        const itemName = item.name.toLowerCase();
        
        // Update patterns
        if (!predictions.patterns[itemName]) {
            predictions.patterns[itemName] = { purchases: [], avgQuantity: 0, frequency: 0 };
        }
        predictions.patterns[itemName].purchases.push({
            date: new Date().toISOString(),
            quantity: item.quantity || 1,
            month
        });
        
        // Calculate averages
        const purchases = predictions.patterns[itemName].purchases;
        predictions.patterns[itemName].avgQuantity = purchases.reduce((sum, p) => sum + p.quantity, 0) / purchases.length;
        predictions.patterns[itemName].frequency = purchases.length;
    }
    
    writeData(`predictions_${email}.json`, predictions);
}

app.get('/api/predictions', authenticateToken, (req, res) => {
    const predictions = readData(`predictions_${req.user.email}.json`) || { monthlyNeeds: {}, patterns: {} };
    const purchaseData = readData(`purchases_${req.user.email}.json`) || { history: [] };
    
    // Analyze purchase patterns
    const monthlyAnalysis = {};
    const itemFrequency = {};
    
    for (const purchase of purchaseData.history) {
        const month = new Date(purchase.date).getMonth() + 1;
        if (!monthlyAnalysis[month]) {
            monthlyAnalysis[month] = { total: 0, items: {} };
        }
        monthlyAnalysis[month].total += purchase.totalAmount;
        
        for (const item of purchase.items) {
            const itemName = item.name.toLowerCase();
            if (!itemFrequency[itemName]) {
                itemFrequency[itemName] = { count: 0, totalQuantity: 0, lastPurchase: null };
            }
            itemFrequency[itemName].count++;
            itemFrequency[itemName].totalQuantity += item.quantity || 1;
            itemFrequency[itemName].lastPurchase = purchase.date;
        }
    }
    
    // Generate predictions
    const predictedNeeds = [];
    for (const [item, data] of Object.entries(itemFrequency)) {
        if (data.count >= 2) { // Only predict if purchased at least twice
            const avgQuantity = Math.ceil(data.totalQuantity / data.count);
            const daysSinceLastPurchase = data.lastPurchase 
                ? Math.ceil((new Date() - new Date(data.lastPurchase)) / (1000 * 60 * 60 * 24))
                : 30;
            const purchaseInterval = purchaseData.history.length > 1 
                ? Math.ceil(30 / (data.count / (purchaseData.history.length / 30))) 
                : 30;
            
            predictedNeeds.push({
                item,
                avgQuantity,
                purchaseFrequency: data.count,
                daysSinceLastPurchase,
                estimatedPurchaseInterval: purchaseInterval,
                urgency: daysSinceLastPurchase >= purchaseInterval ? 'high' : 
                         daysSinceLastPurchase >= purchaseInterval * 0.7 ? 'medium' : 'low'
            });
        }
    }
    
    // Sort by urgency
    predictedNeeds.sort((a, b) => {
        const urgencyOrder = { high: 0, medium: 1, low: 2 };
        return urgencyOrder[a.urgency] - urgencyOrder[b.urgency];
    });
    
    res.json({
        predictions: predictedNeeds,
        monthlyAnalysis,
        patterns: predictions.patterns
    });
});

// ==================== FESTIVAL PLANNING ====================
app.get('/api/festivals', authenticateToken, (req, res) => {
    const currentMonth = new Date().getMonth() + 1;
    const upcomingFestivals = [];
    
    for (const [id, festival] of Object.entries(festivalDatabase)) {
        const monthsUntil = festival.month >= currentMonth 
            ? festival.month - currentMonth 
            : (12 - currentMonth) + festival.month;
        
        if (monthsUntil <= 3) { // Show festivals within next 3 months
            upcomingFestivals.push({
                id,
                ...festival,
                monthsUntil,
                suggestedBudgetIncrease: `${((festival.budgetMultiplier - 1) * 100).toFixed(0)}%`
            });
        }
    }
    
    upcomingFestivals.sort((a, b) => a.monthsUntil - b.monthsUntil);
    
    res.json({ festivals: upcomingFestivals });
});

app.get('/api/festival/:id', authenticateToken, (req, res) => {
    const festival = festivalDatabase[req.params.id];
    if (!festival) {
        return res.status(404).json({ error: 'Festival not found' });
    }
    
    // Get prices for essential items
    const itemPrices = [];
    for (const item of festival.essentialItems) {
        const products = productDatabase[item];
        if (products) {
            const lowestPrice = Math.min(...products.map(p => p.price));
            itemPrices.push({ item, lowestPrice, available: true });
        } else {
            itemPrices.push({ item, lowestPrice: 0, available: false });
        }
    }
    
    const estimatedCost = itemPrices.reduce((sum, item) => sum + item.lowestPrice, 0);
    
    res.json({
        festival,
        itemPrices,
        estimatedCost,
        recommendation: `Plan to save extra ₹${Math.round(estimatedCost * (festival.budgetMultiplier - 1))} for ${festival.name}`
    });
});

// ==================== BUDGET PLANNING ====================
app.get('/api/budget-plan', authenticateToken, (req, res) => {
    const users = readData('users.json');
    const user = users[req.user.email];
    const purchaseData = readData(`purchases_${req.user.email}.json`) || { history: [], totalSpent: 0 };
    
    const currentMonth = new Date().getMonth() + 1;
    const currentYear = new Date().getFullYear();
    
    // Calculate this month's spending
    const thisMonthPurchases = purchaseData.history.filter(p => {
        const date = new Date(p.date);
        return date.getMonth() + 1 === currentMonth && date.getFullYear() === currentYear;
    });
    
    const thisMonthSpent = thisMonthPurchases.reduce((sum, p) => sum + p.totalAmount, 0);
    const remainingBudget = user.monthlyBudget - thisMonthSpent;
    const daysInMonth = new Date(currentYear, currentMonth, 0).getDate();
    const dayOfMonth = new Date().getDate();
    const daysRemaining = daysInMonth - dayOfMonth;
    const dailyBudget = daysRemaining > 0 ? Math.round(remainingBudget / daysRemaining) : 0;
    
    // Category breakdown
    const categorySpending = {};
    for (const purchase of thisMonthPurchases) {
        for (const item of purchase.items) {
            const category = item.category || 'other';
            categorySpending[category] = (categorySpending[category] || 0) + item.price * (item.quantity || 1);
        }
    }
    
    // Check for upcoming festivals
    let festivalAlert = null;
    for (const [id, festival] of Object.entries(festivalDatabase)) {
        const monthsUntil = festival.month >= currentMonth 
            ? festival.month - currentMonth 
            : (12 - currentMonth) + festival.month;
        if (monthsUntil === 1) {
            festivalAlert = {
                festival: festival.name,
                message: `${festival.name} is next month! Consider saving extra for celebrations.`,
                suggestedSavings: Math.round(user.monthlyBudget * (festival.budgetMultiplier - 1) * 0.5)
            };
            break;
        }
    }
    
    res.json({
        monthlyBudget: user.monthlyBudget,
        thisMonthSpent,
        remainingBudget,
        daysRemaining,
        dailyBudget,
        spendingProgress: Math.round((thisMonthSpent / user.monthlyBudget) * 100),
        categorySpending,
        festivalAlert,
        status: remainingBudget < 0 ? 'over-budget' : 
                remainingBudget < user.monthlyBudget * 0.2 ? 'low-budget' : 'on-track'
    });
});

// ==================== REMINDERS ====================
app.get('/api/reminders', authenticateToken, (req, res) => {
    const inventory = readData(`inventory_${req.user.email}.json`) || { items: [] };
    const predictions = readData(`predictions_${req.user.email}.json`) || { monthlyNeeds: {}, patterns: {} };
    
    const reminders = [];
    const today = new Date();
    
    // Expiry reminders
    for (const item of inventory.items) {
        const expiryDate = new Date(item.expiryDate);
        const daysUntilExpiry = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24));
        
        if (daysUntilExpiry <= 7 && daysUntilExpiry > 0) {
            reminders.push({
                type: 'expiry',
                priority: daysUntilExpiry <= 3 ? 'high' : 'medium',
                item: item.item,
                message: `${item.item} expires in ${daysUntilExpiry} day(s)`,
                daysUntilExpiry
            });
        } else if (daysUntilExpiry <= 0) {
            reminders.push({
                type: 'expired',
                priority: 'high',
                item: item.item,
                message: `${item.item} has expired!`,
                daysUntilExpiry
            });
        }
    }
    
    // Low stock reminders
    for (const item of inventory.items) {
        if (item.remaining <= item.quantity * 0.2) {
            reminders.push({
                type: 'low-stock',
                priority: 'medium',
                item: item.item,
                message: `${item.item} is running low (${item.remaining} ${item.unit} remaining)`
            });
        }
    }
    
    // Restock reminders based on predictions
    for (const [itemName, pattern] of Object.entries(predictions.patterns)) {
        if (pattern.purchases.length >= 2) {
            const lastPurchase = pattern.purchases[pattern.purchases.length - 1];
            const daysSince = Math.ceil((today - new Date(lastPurchase.date)) / (1000 * 60 * 60 * 24));
            const avgInterval = 30 / (pattern.purchases.length / 2); // Rough estimate
            
            if (daysSince >= avgInterval * 0.9) {
                reminders.push({
                    type: 'restock',
                    priority: daysSince >= avgInterval ? 'high' : 'low',
                    item: itemName,
                    message: `Time to restock ${itemName}`,
                    daysSinceLastPurchase: daysSince
                });
            }
        }
    }
    
    // Sort by priority
    reminders.sort((a, b) => {
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
    
    res.json({ reminders });
});

// ==================== SYSTEM LEARNING UPDATE ====================
app.post('/api/feedback', authenticateToken, (req, res) => {
    const { purchaseId, rating, feedback } = req.body;
    const feedbackData = readData('feedback.json') || {};
    
    if (!feedbackData[req.user.email]) {
        feedbackData[req.user.email] = [];
    }
    
    feedbackData[req.user.email].push({
        purchaseId,
        rating,
        feedback,
        date: new Date().toISOString()
    });
    
    writeData('feedback.json', feedbackData);
    res.json({ success: true, message: 'Feedback recorded' });
});

// ==================== DASHBOARD STATS ====================
app.get('/api/dashboard-stats', authenticateToken, (req, res) => {
    const users = readData('users.json');
    const user = users[req.user.email];
    const purchaseData = readData(`purchases_${req.user.email}.json`) || { history: [], totalSpent: 0 };
    const inventory = readData(`inventory_${req.user.email}.json`) || { items: [] };
    
    const currentMonth = new Date().getMonth() + 1;
    const currentYear = new Date().getFullYear();
    
    const thisMonthPurchases = purchaseData.history.filter(p => {
        const date = new Date(p.date);
        return date.getMonth() + 1 === currentMonth && date.getFullYear() === currentYear;
    });
    
    const thisMonthSpent = thisMonthPurchases.reduce((sum, p) => sum + p.totalAmount, 0);
    
    // Count expiring items
    const today = new Date();
    const expiringItems = inventory.items.filter(item => {
        const daysUntilExpiry = Math.ceil((new Date(item.expiryDate) - today) / (1000 * 60 * 60 * 24));
        return daysUntilExpiry <= 7 && daysUntilExpiry > 0;
    });
    
    res.json({
        user: {
            username: user.username,
            monthlyBudget: user.monthlyBudget,
            familySize: user.familySize
        },
        budget: {
            monthly: user.monthlyBudget,
            spent: thisMonthSpent,
            remaining: user.monthlyBudget - thisMonthSpent,
            percentage: Math.round((thisMonthSpent / user.monthlyBudget) * 100)
        },
        inventory: {
            totalItems: inventory.items.length,
            expiringCount: expiringItems.length
        },
        purchases: {
            totalCount: purchaseData.history.length,
            thisMonthCount: thisMonthPurchases.length,
            lifetimeSpent: purchaseData.totalSpent
        }
    });
});

// ==================== START SERVER ====================
app.listen(PORT, () => {
    console.log(`🛒 Smart Shopping Assistant running at http://localhost:${PORT}`);
    console.log(`📦 Features: Predictions, Inventory, Expiry Tracking, Budget Planning, Festival Planning`);
});
