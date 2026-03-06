// ==================== COMPREHENSIVE PRODUCT DATABASE (Prices in INR) ====================
// All household items including vegetables, fruits, dairy, stationery, essentials, etc.

const productDatabase = {
    // ===================== VEGETABLES =====================
    'onion': [
        { platform: 'bigbasket', name: 'Onion (Pyaz) 1kg', price: 35, rating: 4.3, inStock: true, brand: 'Fresh', category: 'vegetables', shelfLife: 14, unit: '1kg' },
        { platform: 'jiomart', name: 'Onion 1kg', price: 32, rating: 4.2, inStock: true, brand: 'Farm Fresh', category: 'vegetables', shelfLife: 14, unit: '1kg' },
        { platform: 'blinkit', name: 'Onion 1kg', price: 38, rating: 4.4, inStock: true, brand: 'Blinkit', category: 'vegetables', shelfLife: 14, unit: '1kg' },
        { platform: 'dmart', name: 'Onion 1kg', price: 30, rating: 4.1, inStock: true, brand: 'Local', category: 'vegetables', shelfLife: 14, unit: '1kg' }
    ],
    'tomato': [
        { platform: 'bigbasket', name: 'Tomato (Tamatar) 1kg', price: 45, rating: 4.4, inStock: true, brand: 'Fresh', category: 'vegetables', shelfLife: 7, unit: '1kg' },
        { platform: 'jiomart', name: 'Tomato Local 1kg', price: 42, rating: 4.3, inStock: true, brand: 'Farm Fresh', category: 'vegetables', shelfLife: 7, unit: '1kg' },
        { platform: 'blinkit', name: 'Tomato 1kg', price: 48, rating: 4.5, inStock: true, brand: 'Blinkit', category: 'vegetables', shelfLife: 7, unit: '1kg' },
        { platform: 'dmart', name: 'Tomato 1kg', price: 40, rating: 4.2, inStock: true, brand: 'Local', category: 'vegetables', shelfLife: 7, unit: '1kg' }
    ],
    'potato': [
        { platform: 'bigbasket', name: 'Potato (Aloo) 1kg', price: 30, rating: 4.4, inStock: true, brand: 'Fresh', category: 'vegetables', shelfLife: 30, unit: '1kg' },
        { platform: 'jiomart', name: 'Potato 1kg', price: 28, rating: 4.3, inStock: true, brand: 'Farm Fresh', category: 'vegetables', shelfLife: 30, unit: '1kg' },
        { platform: 'blinkit', name: 'Potato 1kg', price: 32, rating: 4.4, inStock: true, brand: 'Blinkit', category: 'vegetables', shelfLife: 30, unit: '1kg' },
        { platform: 'dmart', name: 'Potato 1kg', price: 26, rating: 4.2, inStock: true, brand: 'Local', category: 'vegetables', shelfLife: 30, unit: '1kg' }
    ],
    'carrot': [
        { platform: 'bigbasket', name: 'Carrot (Gajar) 500g', price: 35, rating: 4.5, inStock: true, brand: 'Organic', category: 'vegetables', shelfLife: 14, unit: '500g' },
        { platform: 'jiomart', name: 'Carrot Red 500g', price: 30, rating: 4.3, inStock: true, brand: 'Farm Fresh', category: 'vegetables', shelfLife: 14, unit: '500g' },
        { platform: 'blinkit', name: 'Carrot 500g', price: 38, rating: 4.4, inStock: true, brand: 'Blinkit', category: 'vegetables', shelfLife: 14, unit: '500g' }
    ],
    'capsicum': [
        { platform: 'bigbasket', name: 'Capsicum Green 250g', price: 35, rating: 4.4, inStock: true, brand: 'Fresh', category: 'vegetables', shelfLife: 7, unit: '250g' },
        { platform: 'jiomart', name: 'Capsicum Green 250g', price: 32, rating: 4.3, inStock: true, brand: 'Farm Fresh', category: 'vegetables', shelfLife: 7, unit: '250g' },
        { platform: 'blinkit', name: 'Capsicum Mixed 250g', price: 45, rating: 4.5, inStock: true, brand: 'Blinkit', category: 'vegetables', shelfLife: 7, unit: '250g' }
    ],
    'cabbage': [
        { platform: 'bigbasket', name: 'Cabbage (Patta Gobi) 1pc', price: 35, rating: 4.3, inStock: true, brand: 'Fresh', category: 'vegetables', shelfLife: 14, unit: '1pc' },
        { platform: 'jiomart', name: 'Cabbage 1pc', price: 30, rating: 4.2, inStock: true, brand: 'Local', category: 'vegetables', shelfLife: 14, unit: '1pc' },
        { platform: 'blinkit', name: 'Cabbage 1pc', price: 38, rating: 4.4, inStock: true, brand: 'Blinkit', category: 'vegetables', shelfLife: 14, unit: '1pc' }
    ],
    'cauliflower': [
        { platform: 'bigbasket', name: 'Cauliflower (Phool Gobi) 1pc', price: 45, rating: 4.4, inStock: true, brand: 'Fresh', category: 'vegetables', shelfLife: 7, unit: '1pc' },
        { platform: 'jiomart', name: 'Cauliflower 1pc', price: 40, rating: 4.3, inStock: true, brand: 'Local', category: 'vegetables', shelfLife: 7, unit: '1pc' },
        { platform: 'blinkit', name: 'Cauliflower 1pc', price: 48, rating: 4.5, inStock: true, brand: 'Blinkit', category: 'vegetables', shelfLife: 7, unit: '1pc' }
    ],
    'spinach': [
        { platform: 'bigbasket', name: 'Spinach (Palak) 250g', price: 25, rating: 4.4, inStock: true, brand: 'Organic', category: 'vegetables', shelfLife: 3, unit: '250g' },
        { platform: 'jiomart', name: 'Spinach 250g', price: 22, rating: 4.3, inStock: true, brand: 'Farm Fresh', category: 'vegetables', shelfLife: 3, unit: '250g' },
        { platform: 'blinkit', name: 'Baby Spinach 200g', price: 35, rating: 4.5, inStock: true, brand: 'Blinkit', category: 'vegetables', shelfLife: 3, unit: '200g' }
    ],
    'brinjal': [
        { platform: 'bigbasket', name: 'Brinjal (Baingan) 500g', price: 30, rating: 4.3, inStock: true, brand: 'Fresh', category: 'vegetables', shelfLife: 7, unit: '500g' },
        { platform: 'jiomart', name: 'Brinjal Purple 500g', price: 28, rating: 4.2, inStock: true, brand: 'Local', category: 'vegetables', shelfLife: 7, unit: '500g' },
        { platform: 'blinkit', name: 'Brinjal 500g', price: 32, rating: 4.4, inStock: true, brand: 'Blinkit', category: 'vegetables', shelfLife: 7, unit: '500g' }
    ],
    'ladyfinger': [
        { platform: 'bigbasket', name: 'Lady Finger (Bhindi) 500g', price: 45, rating: 4.4, inStock: true, brand: 'Fresh', category: 'vegetables', shelfLife: 5, unit: '500g' },
        { platform: 'jiomart', name: 'Bhindi 500g', price: 42, rating: 4.3, inStock: true, brand: 'Local', category: 'vegetables', shelfLife: 5, unit: '500g' },
        { platform: 'blinkit', name: 'Okra/Bhindi 500g', price: 48, rating: 4.5, inStock: true, brand: 'Blinkit', category: 'vegetables', shelfLife: 5, unit: '500g' }
    ],
    'cucumber': [
        { platform: 'bigbasket', name: 'Cucumber (Kheera) 500g', price: 25, rating: 4.4, inStock: true, brand: 'Fresh', category: 'vegetables', shelfLife: 7, unit: '500g' },
        { platform: 'jiomart', name: 'Cucumber 500g', price: 22, rating: 4.3, inStock: true, brand: 'Local', category: 'vegetables', shelfLife: 7, unit: '500g' },
        { platform: 'blinkit', name: 'Cucumber 500g', price: 28, rating: 4.5, inStock: true, brand: 'Blinkit', category: 'vegetables', shelfLife: 7, unit: '500g' }
    ],
    'ginger': [
        { platform: 'bigbasket', name: 'Ginger (Adrak) 250g', price: 35, rating: 4.5, inStock: true, brand: 'Fresh', category: 'vegetables', shelfLife: 21, unit: '250g' },
        { platform: 'jiomart', name: 'Ginger 250g', price: 32, rating: 4.4, inStock: true, brand: 'Local', category: 'vegetables', shelfLife: 21, unit: '250g' },
        { platform: 'blinkit', name: 'Ginger 250g', price: 38, rating: 4.5, inStock: true, brand: 'Blinkit', category: 'vegetables', shelfLife: 21, unit: '250g' }
    ],
    'garlic': [
        { platform: 'bigbasket', name: 'Garlic (Lehsun) 250g', price: 45, rating: 4.4, inStock: true, brand: 'Fresh', category: 'vegetables', shelfLife: 30, unit: '250g' },
        { platform: 'jiomart', name: 'Garlic 250g', price: 42, rating: 4.3, inStock: true, brand: 'Local', category: 'vegetables', shelfLife: 30, unit: '250g' },
        { platform: 'blinkit', name: 'Garlic 250g', price: 48, rating: 4.5, inStock: true, brand: 'Blinkit', category: 'vegetables', shelfLife: 30, unit: '250g' }
    ],
    'green chilli': [
        { platform: 'bigbasket', name: 'Green Chilli (Hari Mirch) 100g', price: 15, rating: 4.3, inStock: true, brand: 'Fresh', category: 'vegetables', shelfLife: 7, unit: '100g' },
        { platform: 'jiomart', name: 'Green Chilli 100g', price: 12, rating: 4.2, inStock: true, brand: 'Local', category: 'vegetables', shelfLife: 7, unit: '100g' },
        { platform: 'blinkit', name: 'Green Chilli 100g', price: 18, rating: 4.4, inStock: true, brand: 'Blinkit', category: 'vegetables', shelfLife: 7, unit: '100g' }
    ],
    'coriander': [
        { platform: 'bigbasket', name: 'Coriander Leaves (Dhaniya) 100g', price: 15, rating: 4.4, inStock: true, brand: 'Fresh', category: 'vegetables', shelfLife: 3, unit: '100g' },
        { platform: 'jiomart', name: 'Coriander 100g', price: 12, rating: 4.3, inStock: true, brand: 'Local', category: 'vegetables', shelfLife: 3, unit: '100g' },
        { platform: 'blinkit', name: 'Fresh Coriander 100g', price: 18, rating: 4.5, inStock: true, brand: 'Blinkit', category: 'vegetables', shelfLife: 3, unit: '100g' }
    ],
    'beans': [
        { platform: 'bigbasket', name: 'French Beans 250g', price: 35, rating: 4.4, inStock: true, brand: 'Fresh', category: 'vegetables', shelfLife: 5, unit: '250g' },
        { platform: 'jiomart', name: 'Beans 250g', price: 32, rating: 4.3, inStock: true, brand: 'Local', category: 'vegetables', shelfLife: 5, unit: '250g' },
        { platform: 'blinkit', name: 'French Beans 250g', price: 38, rating: 4.5, inStock: true, brand: 'Blinkit', category: 'vegetables', shelfLife: 5, unit: '250g' }
    ],
    'peas': [
        { platform: 'bigbasket', name: 'Green Peas (Matar) 250g', price: 55, rating: 4.5, inStock: true, brand: 'Fresh', category: 'vegetables', shelfLife: 5, unit: '250g' },
        { platform: 'jiomart', name: 'Green Peas 250g', price: 50, rating: 4.4, inStock: true, brand: 'Local', category: 'vegetables', shelfLife: 5, unit: '250g' },
        { platform: 'blinkit', name: 'Shelled Peas 250g', price: 60, rating: 4.6, inStock: true, brand: 'Blinkit', category: 'vegetables', shelfLife: 5, unit: '250g' }
    ],
    'mushroom': [
        { platform: 'bigbasket', name: 'Button Mushroom 200g', price: 65, rating: 4.5, inStock: true, brand: 'Fresh', category: 'vegetables', shelfLife: 5, unit: '200g' },
        { platform: 'jiomart', name: 'Mushroom 200g', price: 60, rating: 4.4, inStock: true, brand: 'Local', category: 'vegetables', shelfLife: 5, unit: '200g' },
        { platform: 'blinkit', name: 'Button Mushroom 200g', price: 70, rating: 4.6, inStock: true, brand: 'Blinkit', category: 'vegetables', shelfLife: 5, unit: '200g' }
    ],
    'broccoli': [
        { platform: 'bigbasket', name: 'Broccoli 300g', price: 75, rating: 4.5, inStock: true, brand: 'Exotic', category: 'vegetables', shelfLife: 7, unit: '300g' },
        { platform: 'jiomart', name: 'Broccoli 300g', price: 70, rating: 4.4, inStock: true, brand: 'Fresh', category: 'vegetables', shelfLife: 7, unit: '300g' },
        { platform: 'blinkit', name: 'Broccoli 300g', price: 85, rating: 4.6, inStock: true, brand: 'Blinkit', category: 'vegetables', shelfLife: 7, unit: '300g' }
    ],
    'lemon': [
        { platform: 'bigbasket', name: 'Lemon (Nimbu) 250g', price: 25, rating: 4.4, inStock: true, brand: 'Fresh', category: 'vegetables', shelfLife: 14, unit: '250g' },
        { platform: 'jiomart', name: 'Lemon 250g', price: 22, rating: 4.3, inStock: true, brand: 'Local', category: 'vegetables', shelfLife: 14, unit: '250g' },
        { platform: 'blinkit', name: 'Lemon 250g', price: 28, rating: 4.5, inStock: true, brand: 'Blinkit', category: 'vegetables', shelfLife: 14, unit: '250g' }
    ],

    // ===================== FRUITS =====================
    'apple': [
        { platform: 'amazon', name: 'Apple Shimla 1kg', price: 180, rating: 4.5, inStock: true, brand: 'Fresho', category: 'fruits', shelfLife: 14, unit: '1kg' },
        { platform: 'bigbasket', name: 'Apple Royal Gala 1kg', price: 220, rating: 4.6, inStock: true, brand: 'Imported', category: 'fruits', shelfLife: 14, unit: '1kg' },
        { platform: 'jiomart', name: 'Apple Kashmiri 1kg', price: 165, rating: 4.4, inStock: true, brand: 'Local', category: 'fruits', shelfLife: 14, unit: '1kg' },
        { platform: 'blinkit', name: 'Apple Red 1kg', price: 195, rating: 4.5, inStock: true, brand: 'Blinkit', category: 'fruits', shelfLife: 14, unit: '1kg' }
    ],
    'banana': [
        { platform: 'bigbasket', name: 'Banana Robusta 1 Dozen', price: 50, rating: 4.5, inStock: true, brand: 'Fresh', category: 'fruits', shelfLife: 5, unit: '12 pcs' },
        { platform: 'jiomart', name: 'Banana Elaichi 1 Dozen', price: 65, rating: 4.6, inStock: true, brand: 'Local', category: 'fruits', shelfLife: 5, unit: '12 pcs' },
        { platform: 'blinkit', name: 'Banana 1 Dozen', price: 55, rating: 4.5, inStock: true, brand: 'Blinkit', category: 'fruits', shelfLife: 5, unit: '12 pcs' },
        { platform: 'dmart', name: 'Banana 1 Dozen', price: 45, rating: 4.3, inStock: true, brand: 'Local', category: 'fruits', shelfLife: 5, unit: '12 pcs' }
    ],
    'orange': [
        { platform: 'bigbasket', name: 'Orange Nagpur 1kg', price: 95, rating: 4.5, inStock: true, brand: 'Fresh', category: 'fruits', shelfLife: 14, unit: '1kg' },
        { platform: 'jiomart', name: 'Orange 1kg', price: 85, rating: 4.4, inStock: true, brand: 'Local', category: 'fruits', shelfLife: 14, unit: '1kg' },
        { platform: 'blinkit', name: 'Malta Orange 1kg', price: 105, rating: 4.6, inStock: true, brand: 'Blinkit', category: 'fruits', shelfLife: 14, unit: '1kg' }
    ],
    'mango': [
        { platform: 'bigbasket', name: 'Mango Alphonso 1kg', price: 450, rating: 4.8, inStock: true, brand: 'Ratnagiri', category: 'fruits', shelfLife: 7, unit: '1kg' },
        { platform: 'jiomart', name: 'Mango Kesar 1kg', price: 280, rating: 4.6, inStock: true, brand: 'Gujarat', category: 'fruits', shelfLife: 7, unit: '1kg' },
        { platform: 'amazon', name: 'Mango Dasheri 1kg', price: 180, rating: 4.5, inStock: true, brand: 'UP', category: 'fruits', shelfLife: 7, unit: '1kg' }
    ],
    'grapes': [
        { platform: 'bigbasket', name: 'Grapes Green Seedless 500g', price: 85, rating: 4.5, inStock: true, brand: 'Fresh', category: 'fruits', shelfLife: 7, unit: '500g' },
        { platform: 'jiomart', name: 'Grapes Black 500g', price: 95, rating: 4.6, inStock: true, brand: 'Local', category: 'fruits', shelfLife: 7, unit: '500g' },
        { platform: 'blinkit', name: 'Grapes 500g', price: 90, rating: 4.5, inStock: true, brand: 'Blinkit', category: 'fruits', shelfLife: 7, unit: '500g' }
    ],
    'papaya': [
        { platform: 'bigbasket', name: 'Papaya 1pc', price: 55, rating: 4.4, inStock: true, brand: 'Fresh', category: 'fruits', shelfLife: 7, unit: '1pc' },
        { platform: 'jiomart', name: 'Papaya 1pc', price: 50, rating: 4.3, inStock: true, brand: 'Local', category: 'fruits', shelfLife: 7, unit: '1pc' },
        { platform: 'blinkit', name: 'Papaya 1pc', price: 60, rating: 4.5, inStock: true, brand: 'Blinkit', category: 'fruits', shelfLife: 7, unit: '1pc' }
    ],
    'watermelon': [
        { platform: 'bigbasket', name: 'Watermelon 1pc', price: 65, rating: 4.5, inStock: true, brand: 'Fresh', category: 'fruits', shelfLife: 7, unit: '1pc' },
        { platform: 'jiomart', name: 'Watermelon 1pc', price: 55, rating: 4.4, inStock: true, brand: 'Local', category: 'fruits', shelfLife: 7, unit: '1pc' },
        { platform: 'blinkit', name: 'Watermelon Cut 1kg', price: 45, rating: 4.5, inStock: true, brand: 'Blinkit', category: 'fruits', shelfLife: 3, unit: '1kg' }
    ],
    'pomegranate': [
        { platform: 'bigbasket', name: 'Pomegranate (Anar) 500g', price: 125, rating: 4.5, inStock: true, brand: 'Fresh', category: 'fruits', shelfLife: 14, unit: '500g' },
        { platform: 'jiomart', name: 'Pomegranate 500g', price: 115, rating: 4.4, inStock: true, brand: 'Local', category: 'fruits', shelfLife: 14, unit: '500g' },
        { platform: 'blinkit', name: 'Pomegranate 500g', price: 135, rating: 4.6, inStock: true, brand: 'Blinkit', category: 'fruits', shelfLife: 14, unit: '500g' }
    ],
    'guava': [
        { platform: 'bigbasket', name: 'Guava (Amrud) 500g', price: 55, rating: 4.4, inStock: true, brand: 'Fresh', category: 'fruits', shelfLife: 5, unit: '500g' },
        { platform: 'jiomart', name: 'Guava 500g', price: 48, rating: 4.3, inStock: true, brand: 'Local', category: 'fruits', shelfLife: 5, unit: '500g' },
        { platform: 'blinkit', name: 'Guava 500g', price: 60, rating: 4.5, inStock: true, brand: 'Blinkit', category: 'fruits', shelfLife: 5, unit: '500g' }
    ],
    'pineapple': [
        { platform: 'bigbasket', name: 'Pineapple 1pc', price: 65, rating: 4.5, inStock: true, brand: 'Fresh', category: 'fruits', shelfLife: 7, unit: '1pc' },
        { platform: 'jiomart', name: 'Pineapple 1pc', price: 55, rating: 4.4, inStock: true, brand: 'Local', category: 'fruits', shelfLife: 7, unit: '1pc' },
        { platform: 'blinkit', name: 'Pineapple 1pc', price: 70, rating: 4.5, inStock: true, brand: 'Blinkit', category: 'fruits', shelfLife: 7, unit: '1pc' }
    ],
    'coconut': [
        { platform: 'bigbasket', name: 'Coconut (Nariyal) 1pc', price: 35, rating: 4.4, inStock: true, brand: 'Fresh', category: 'fruits', shelfLife: 21, unit: '1pc' },
        { platform: 'jiomart', name: 'Coconut 1pc', price: 30, rating: 4.3, inStock: true, brand: 'Local', category: 'fruits', shelfLife: 21, unit: '1pc' },
        { platform: 'blinkit', name: 'Coconut Whole 1pc', price: 38, rating: 4.5, inStock: true, brand: 'Blinkit', category: 'fruits', shelfLife: 21, unit: '1pc' }
    ],
    'kiwi': [
        { platform: 'bigbasket', name: 'Kiwi Green 3pcs', price: 115, rating: 4.5, inStock: true, brand: 'Imported', category: 'fruits', shelfLife: 10, unit: '3pcs' },
        { platform: 'amazon', name: 'Kiwi Fruit 3pcs', price: 120, rating: 4.6, inStock: true, brand: 'Fresho', category: 'fruits', shelfLife: 10, unit: '3pcs' },
        { platform: 'blinkit', name: 'Kiwi 3pcs', price: 125, rating: 4.5, inStock: true, brand: 'Blinkit', category: 'fruits', shelfLife: 10, unit: '3pcs' }
    ],
    'strawberry': [
        { platform: 'bigbasket', name: 'Strawberry 200g', price: 125, rating: 4.6, inStock: true, brand: 'Fresh', category: 'fruits', shelfLife: 5, unit: '200g' },
        { platform: 'blinkit', name: 'Strawberry 200g', price: 135, rating: 4.7, inStock: true, brand: 'Blinkit', category: 'fruits', shelfLife: 5, unit: '200g' }
    ],
    'chikoo': [
        { platform: 'bigbasket', name: 'Chikoo (Sapota) 500g', price: 65, rating: 4.4, inStock: true, brand: 'Fresh', category: 'fruits', shelfLife: 7, unit: '500g' },
        { platform: 'jiomart', name: 'Chikoo 500g', price: 58, rating: 4.3, inStock: true, brand: 'Local', category: 'fruits', shelfLife: 7, unit: '500g' },
        { platform: 'blinkit', name: 'Chikoo 500g', price: 70, rating: 4.5, inStock: true, brand: 'Blinkit', category: 'fruits', shelfLife: 7, unit: '500g' }
    ],

    // ===================== DAIRY & EGGS =====================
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
    'cheese': [
        { platform: 'amazon', name: 'Amul Cheese Slices 200g', price: 125, rating: 4.5, inStock: true, brand: 'Amul', category: 'dairy', shelfLife: 90, unit: '200g' },
        { platform: 'bigbasket', name: 'Britannia Cheese Cubes 200g', price: 135, rating: 4.4, inStock: true, brand: 'Britannia', category: 'dairy', shelfLife: 90, unit: '200g' },
        { platform: 'flipkart', name: 'Amul Cheese Block 200g', price: 130, rating: 4.5, inStock: true, brand: 'Amul', category: 'dairy', shelfLife: 90, unit: '200g' }
    ],
    'ghee': [
        { platform: 'amazon', name: 'Amul Pure Ghee 1L', price: 580, rating: 4.7, inStock: true, brand: 'Amul', category: 'dairy', shelfLife: 365, unit: '1L' },
        { platform: 'bigbasket', name: 'Mother Dairy Cow Ghee 1L', price: 620, rating: 4.6, inStock: true, brand: 'Mother Dairy', category: 'dairy', shelfLife: 365, unit: '1L' },
        { platform: 'flipkart', name: 'Patanjali Cow Ghee 1L', price: 550, rating: 4.5, inStock: true, brand: 'Patanjali', category: 'dairy', shelfLife: 365, unit: '1L' },
        { platform: 'dmart', name: 'Amul Ghee 1L', price: 565, rating: 4.7, inStock: true, brand: 'Amul', category: 'dairy', shelfLife: 365, unit: '1L' }
    ],
    'cream': [
        { platform: 'bigbasket', name: 'Amul Fresh Cream 200ml', price: 65, rating: 4.5, inStock: true, brand: 'Amul', category: 'dairy', shelfLife: 21, unit: '200ml' },
        { platform: 'blinkit', name: 'Amul Fresh Cream 200ml', price: 68, rating: 4.5, inStock: true, brand: 'Amul', category: 'dairy', shelfLife: 21, unit: '200ml' }
    ],
    'lassi': [
        { platform: 'bigbasket', name: 'Amul Lassi Mango 200ml x 4', price: 80, rating: 4.4, inStock: true, brand: 'Amul', category: 'dairy', shelfLife: 14, unit: '4 pcs' },
        { platform: 'blinkit', name: 'Amul Kool Lassi 200ml', price: 25, rating: 4.5, inStock: true, brand: 'Amul', category: 'dairy', shelfLife: 14, unit: '200ml' }
    ],

    // ===================== STAPLES =====================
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
        { platform: 'dmart', name: 'DMart Whole Wheat Atta 10kg', price: 420, rating: 4.3, inStock: true, brand: 'DMart', category: 'staples', shelfLife: 180, unit: '10kg' }
    ],
    'dal': [
        { platform: 'amazon', name: 'Tata Sampann Toor Dal 1kg', price: 165, rating: 4.5, inStock: true, brand: 'Tata', category: 'staples', shelfLife: 365, unit: '1kg' },
        { platform: 'flipkart', name: 'Fortune Arhar Dal 1kg', price: 155, rating: 4.4, inStock: true, brand: 'Fortune', category: 'staples', shelfLife: 365, unit: '1kg' },
        { platform: 'bigbasket', name: 'BB Popular Toor Dal 1kg', price: 145, rating: 4.3, inStock: true, brand: 'BB', category: 'staples', shelfLife: 365, unit: '1kg' },
        { platform: 'dmart', name: 'DMart Toor Dal 1kg', price: 135, rating: 4.2, inStock: true, brand: 'DMart', category: 'staples', shelfLife: 365, unit: '1kg' }
    ],
    'moong dal': [
        { platform: 'bigbasket', name: 'Tata Moong Dal 1kg', price: 175, rating: 4.5, inStock: true, brand: 'Tata', category: 'staples', shelfLife: 365, unit: '1kg' },
        { platform: 'amazon', name: 'BB Yellow Moong Dal 1kg', price: 165, rating: 4.4, inStock: true, brand: 'BB', category: 'staples', shelfLife: 365, unit: '1kg' }
    ],
    'chana dal': [
        { platform: 'bigbasket', name: 'Fortune Chana Dal 1kg', price: 125, rating: 4.4, inStock: true, brand: 'Fortune', category: 'staples', shelfLife: 365, unit: '1kg' },
        { platform: 'dmart', name: 'Chana Dal 1kg', price: 115, rating: 4.3, inStock: true, brand: 'DMart', category: 'staples', shelfLife: 365, unit: '1kg' }
    ],
    'sugar': [
        { platform: 'amazon', name: 'Trust Classic Sugar 5kg', price: 245, rating: 4.4, inStock: true, brand: 'Trust', category: 'staples', shelfLife: 730, unit: '5kg' },
        { platform: 'bigbasket', name: 'BB Royal Sugar 5kg', price: 235, rating: 4.3, inStock: true, brand: 'BB', category: 'staples', shelfLife: 730, unit: '5kg' },
        { platform: 'dmart', name: 'DMart Sugar 5kg', price: 220, rating: 4.2, inStock: true, brand: 'DMart', category: 'staples', shelfLife: 730, unit: '5kg' }
    ],
    'salt': [
        { platform: 'amazon', name: 'Tata Salt 1kg', price: 28, rating: 4.6, inStock: true, brand: 'Tata', category: 'staples', shelfLife: 730, unit: '1kg' },
        { platform: 'bigbasket', name: 'Catch Salt 1kg', price: 25, rating: 4.4, inStock: true, brand: 'Catch', category: 'staples', shelfLife: 730, unit: '1kg' },
        { platform: 'dmart', name: 'Tata Salt 1kg', price: 24, rating: 4.6, inStock: true, brand: 'Tata', category: 'staples', shelfLife: 730, unit: '1kg' }
    ],
    'poha': [
        { platform: 'bigbasket', name: 'BB Poha Thick 500g', price: 45, rating: 4.4, inStock: true, brand: 'BB', category: 'staples', shelfLife: 180, unit: '500g' },
        { platform: 'amazon', name: 'Saffola Oats Poha 500g', price: 55, rating: 4.5, inStock: true, brand: 'Saffola', category: 'staples', shelfLife: 180, unit: '500g' }
    ],
    'suji': [
        { platform: 'bigbasket', name: 'BB Suji (Rava) 500g', price: 38, rating: 4.4, inStock: true, brand: 'BB', category: 'staples', shelfLife: 180, unit: '500g' },
        { platform: 'amazon', name: 'Aashirvaad Suji 500g', price: 42, rating: 4.5, inStock: true, brand: 'Aashirvaad', category: 'staples', shelfLife: 180, unit: '500g' }
    ],
    'besan': [
        { platform: 'bigbasket', name: 'BB Royal Besan 500g', price: 65, rating: 4.4, inStock: true, brand: 'BB', category: 'staples', shelfLife: 180, unit: '500g' },
        { platform: 'amazon', name: 'Rajdhani Besan 500g', price: 58, rating: 4.5, inStock: true, brand: 'Rajdhani', category: 'staples', shelfLife: 180, unit: '500g' }
    ],
    'maida': [
        { platform: 'bigbasket', name: 'BB Maida 500g', price: 35, rating: 4.3, inStock: true, brand: 'BB', category: 'staples', shelfLife: 180, unit: '500g' },
        { platform: 'amazon', name: 'Pillsbury Maida 500g', price: 40, rating: 4.4, inStock: true, brand: 'Pillsbury', category: 'staples', shelfLife: 180, unit: '500g' }
    ],

    // ===================== COOKING ESSENTIALS =====================
    'oil': [
        { platform: 'amazon', name: 'Fortune Sunflower Oil 5L', price: 750, rating: 4.5, inStock: true, brand: 'Fortune', category: 'cooking', shelfLife: 365, unit: '5L' },
        { platform: 'flipkart', name: 'Saffola Gold Oil 5L', price: 890, rating: 4.6, inStock: true, brand: 'Saffola', category: 'cooking', shelfLife: 365, unit: '5L' },
        { platform: 'bigbasket', name: 'Freedom Sunflower Oil 5L', price: 695, rating: 4.4, inStock: true, brand: 'Freedom', category: 'cooking', shelfLife: 365, unit: '5L' },
        { platform: 'dmart', name: 'DMart Sunflower Oil 5L', price: 650, rating: 4.3, inStock: true, brand: 'DMart', category: 'cooking', shelfLife: 365, unit: '5L' }
    ],
    'mustard oil': [
        { platform: 'amazon', name: 'Fortune Kachi Ghani Mustard Oil 1L', price: 185, rating: 4.5, inStock: true, brand: 'Fortune', category: 'cooking', shelfLife: 365, unit: '1L' },
        { platform: 'bigbasket', name: 'P-Mark Mustard Oil 1L', price: 175, rating: 4.4, inStock: true, brand: 'P-Mark', category: 'cooking', shelfLife: 365, unit: '1L' }
    ],
    'coconut oil': [
        { platform: 'amazon', name: 'Parachute Coconut Oil 1L', price: 285, rating: 4.6, inStock: true, brand: 'Parachute', category: 'cooking', shelfLife: 365, unit: '1L' },
        { platform: 'bigbasket', name: 'KLF Coconad Coconut Oil 1L', price: 265, rating: 4.5, inStock: true, brand: 'KLF', category: 'cooking', shelfLife: 365, unit: '1L' }
    ],
    'olive oil': [
        { platform: 'amazon', name: 'Figaro Olive Oil 500ml', price: 450, rating: 4.5, inStock: true, brand: 'Figaro', category: 'cooking', shelfLife: 365, unit: '500ml' },
        { platform: 'bigbasket', name: 'Borges Olive Oil 500ml', price: 520, rating: 4.6, inStock: true, brand: 'Borges', category: 'cooking', shelfLife: 365, unit: '500ml' }
    ],

    // ===================== SPICES & MASALAS =====================
    'turmeric': [
        { platform: 'amazon', name: 'Everest Turmeric Powder 200g', price: 75, rating: 4.5, inStock: true, brand: 'Everest', category: 'spices', shelfLife: 365, unit: '200g' },
        { platform: 'bigbasket', name: 'MDH Turmeric 200g', price: 70, rating: 4.6, inStock: true, brand: 'MDH', category: 'spices', shelfLife: 365, unit: '200g' },
        { platform: 'jiomart', name: 'Catch Turmeric 200g', price: 65, rating: 4.4, inStock: true, brand: 'Catch', category: 'spices', shelfLife: 365, unit: '200g' }
    ],
    'red chilli': [
        { platform: 'amazon', name: 'Everest Red Chilli Powder 200g', price: 85, rating: 4.5, inStock: true, brand: 'Everest', category: 'spices', shelfLife: 365, unit: '200g' },
        { platform: 'bigbasket', name: 'MDH Red Chilli 200g', price: 80, rating: 4.6, inStock: true, brand: 'MDH', category: 'spices', shelfLife: 365, unit: '200g' },
        { platform: 'jiomart', name: 'Catch Red Chilli 200g', price: 75, rating: 4.4, inStock: true, brand: 'Catch', category: 'spices', shelfLife: 365, unit: '200g' }
    ],
    'coriander powder': [
        { platform: 'amazon', name: 'Everest Coriander Powder 200g', price: 65, rating: 4.5, inStock: true, brand: 'Everest', category: 'spices', shelfLife: 365, unit: '200g' },
        { platform: 'bigbasket', name: 'MDH Coriander 200g', price: 60, rating: 4.6, inStock: true, brand: 'MDH', category: 'spices', shelfLife: 365, unit: '200g' }
    ],
    'cumin': [
        { platform: 'amazon', name: 'Everest Cumin (Jeera) 100g', price: 95, rating: 4.5, inStock: true, brand: 'Everest', category: 'spices', shelfLife: 365, unit: '100g' },
        { platform: 'bigbasket', name: 'MDH Cumin Seeds 100g', price: 90, rating: 4.6, inStock: true, brand: 'MDH', category: 'spices', shelfLife: 365, unit: '100g' }
    ],
    'garam masala': [
        { platform: 'amazon', name: 'Everest Garam Masala 100g', price: 95, rating: 4.6, inStock: true, brand: 'Everest', category: 'spices', shelfLife: 365, unit: '100g' },
        { platform: 'bigbasket', name: 'MDH Garam Masala 100g', price: 90, rating: 4.7, inStock: true, brand: 'MDH', category: 'spices', shelfLife: 365, unit: '100g' }
    ],
    'kitchen king': [
        { platform: 'amazon', name: 'MDH Kitchen King Masala 100g', price: 75, rating: 4.6, inStock: true, brand: 'MDH', category: 'spices', shelfLife: 365, unit: '100g' },
        { platform: 'bigbasket', name: 'Everest Kitchen King 100g', price: 72, rating: 4.5, inStock: true, brand: 'Everest', category: 'spices', shelfLife: 365, unit: '100g' }
    ],
    'biryani masala': [
        { platform: 'amazon', name: 'Everest Biryani Masala 50g', price: 55, rating: 4.6, inStock: true, brand: 'Everest', category: 'spices', shelfLife: 365, unit: '50g' },
        { platform: 'bigbasket', name: 'Shan Biryani Masala 60g', price: 65, rating: 4.7, inStock: true, brand: 'Shan', category: 'spices', shelfLife: 365, unit: '60g' }
    ],
    'black pepper': [
        { platform: 'amazon', name: 'Everest Black Pepper 50g', price: 115, rating: 4.5, inStock: true, brand: 'Everest', category: 'spices', shelfLife: 365, unit: '50g' },
        { platform: 'bigbasket', name: 'Catch Black Pepper Powder 50g', price: 105, rating: 4.4, inStock: true, brand: 'Catch', category: 'spices', shelfLife: 365, unit: '50g' }
    ],

    // ===================== BEVERAGES =====================
    'tea': [
        { platform: 'amazon', name: 'Tata Tea Gold 1kg', price: 520, rating: 4.6, inStock: true, brand: 'Tata', category: 'beverages', shelfLife: 365, unit: '1kg' },
        { platform: 'flipkart', name: 'Red Label Tea 1kg', price: 480, rating: 4.5, inStock: true, brand: 'Brooke Bond', category: 'beverages', shelfLife: 365, unit: '1kg' },
        { platform: 'bigbasket', name: 'Taj Mahal Tea 1kg', price: 620, rating: 4.7, inStock: true, brand: 'Brooke Bond', category: 'beverages', shelfLife: 365, unit: '1kg' },
        { platform: 'jiomart', name: 'Tata Tea Premium 1kg', price: 450, rating: 4.4, inStock: true, brand: 'Tata', category: 'beverages', shelfLife: 365, unit: '1kg' }
    ],
    'green tea': [
        { platform: 'amazon', name: 'Lipton Green Tea 100 bags', price: 350, rating: 4.5, inStock: true, brand: 'Lipton', category: 'beverages', shelfLife: 365, unit: '100 bags' },
        { platform: 'bigbasket', name: 'Tetley Green Tea 100 bags', price: 320, rating: 4.4, inStock: true, brand: 'Tetley', category: 'beverages', shelfLife: 365, unit: '100 bags' }
    ],
    'coffee': [
        { platform: 'amazon', name: 'Nescafe Classic 200g', price: 420, rating: 4.5, inStock: true, brand: 'Nescafe', category: 'beverages', shelfLife: 365, unit: '200g' },
        { platform: 'bigbasket', name: 'Bru Instant Coffee 200g', price: 380, rating: 4.4, inStock: true, brand: 'Bru', category: 'beverages', shelfLife: 365, unit: '200g' },
        { platform: 'flipkart', name: 'Continental Speciale 200g', price: 450, rating: 4.6, inStock: true, brand: 'Continental', category: 'beverages', shelfLife: 365, unit: '200g' }
    ],
    'horlicks': [
        { platform: 'amazon', name: 'Horlicks Health Drink 1kg', price: 485, rating: 4.5, inStock: true, brand: 'Horlicks', category: 'beverages', shelfLife: 365, unit: '1kg' },
        { platform: 'bigbasket', name: 'Horlicks Classic Malt 500g', price: 265, rating: 4.5, inStock: true, brand: 'Horlicks', category: 'beverages', shelfLife: 365, unit: '500g' }
    ],
    'bournvita': [
        { platform: 'amazon', name: 'Cadbury Bournvita 1kg', price: 445, rating: 4.6, inStock: true, brand: 'Cadbury', category: 'beverages', shelfLife: 365, unit: '1kg' },
        { platform: 'bigbasket', name: 'Bournvita Health Drink 500g', price: 245, rating: 4.5, inStock: true, brand: 'Cadbury', category: 'beverages', shelfLife: 365, unit: '500g' }
    ],
    'juice': [
        { platform: 'amazon', name: 'Real Fruit Juice 1L', price: 110, rating: 4.4, inStock: true, brand: 'Real', category: 'beverages', shelfLife: 180, unit: '1L' },
        { platform: 'bigbasket', name: 'Tropicana Orange 1L', price: 120, rating: 4.5, inStock: true, brand: 'Tropicana', category: 'beverages', shelfLife: 180, unit: '1L' },
        { platform: 'blinkit', name: 'Paper Boat Aam Panna 1L', price: 99, rating: 4.5, inStock: true, brand: 'Paper Boat', category: 'beverages', shelfLife: 180, unit: '1L' }
    ],

    // ===================== SNACKS & BISCUITS =====================
    'biscuits': [
        { platform: 'amazon', name: 'Parle-G Family Pack 799g', price: 75, rating: 4.5, inStock: true, brand: 'Parle', category: 'snacks', shelfLife: 180, unit: '799g' },
        { platform: 'bigbasket', name: 'Britannia Good Day 600g', price: 120, rating: 4.6, inStock: true, brand: 'Britannia', category: 'snacks', shelfLife: 180, unit: '600g' },
        { platform: 'jiomart', name: 'Sunfeast Moms Magic 600g', price: 95, rating: 4.4, inStock: true, brand: 'Sunfeast', category: 'snacks', shelfLife: 180, unit: '600g' }
    ],
    'marie': [
        { platform: 'amazon', name: 'Britannia Marie Gold 600g', price: 85, rating: 4.5, inStock: true, brand: 'Britannia', category: 'snacks', shelfLife: 180, unit: '600g' },
        { platform: 'bigbasket', name: 'Parle Marie 800g', price: 95, rating: 4.4, inStock: true, brand: 'Parle', category: 'snacks', shelfLife: 180, unit: '800g' }
    ],
    'namkeen': [
        { platform: 'amazon', name: 'Haldirams Aloo Bhujia 400g', price: 145, rating: 4.5, inStock: true, brand: 'Haldirams', category: 'snacks', shelfLife: 180, unit: '400g' },
        { platform: 'bigbasket', name: 'Bikaji Bhujia Sev 400g', price: 135, rating: 4.4, inStock: true, brand: 'Bikaji', category: 'snacks', shelfLife: 180, unit: '400g' }
    ],
    'chips': [
        { platform: 'amazon', name: 'Lays Classic Salted 177g', price: 60, rating: 4.4, inStock: true, brand: 'Lays', category: 'snacks', shelfLife: 90, unit: '177g' },
        { platform: 'bigbasket', name: 'Kurkure Masala Munch 155g', price: 50, rating: 4.5, inStock: true, brand: 'Kurkure', category: 'snacks', shelfLife: 90, unit: '155g' },
        { platform: 'blinkit', name: 'Pringles Original 107g', price: 149, rating: 4.6, inStock: true, brand: 'Pringles', category: 'snacks', shelfLife: 90, unit: '107g' }
    ],
    'noodles': [
        { platform: 'amazon', name: 'Maggi 2-Minute Noodles 12 pack', price: 168, rating: 4.6, inStock: true, brand: 'Maggi', category: 'snacks', shelfLife: 180, unit: '12 pcs' },
        { platform: 'bigbasket', name: 'Yippee Noodles 12 pack', price: 150, rating: 4.5, inStock: true, brand: 'Sunfeast', category: 'snacks', shelfLife: 180, unit: '12 pcs' },
        { platform: 'jiomart', name: 'Top Ramen 10 pack', price: 120, rating: 4.4, inStock: true, brand: 'Nissin', category: 'snacks', shelfLife: 180, unit: '10 pcs' }
    ],
    'chocolates': [
        { platform: 'amazon', name: 'Cadbury Dairy Milk Silk 150g', price: 165, rating: 4.7, inStock: true, brand: 'Cadbury', category: 'snacks', shelfLife: 365, unit: '150g' },
        { platform: 'bigbasket', name: 'Cadbury Celebrations Pack', price: 320, rating: 4.6, inStock: true, brand: 'Cadbury', category: 'snacks', shelfLife: 365, unit: '1 box' },
        { platform: 'blinkit', name: 'KitKat 4 Finger 6 pack', price: 180, rating: 4.5, inStock: true, brand: 'Nestle', category: 'snacks', shelfLife: 365, unit: '6 pcs' }
    ],

    // ===================== BREAD & BAKERY =====================
    'bread': [
        { platform: 'amazon', name: 'Britannia White Bread 400g', price: 45, rating: 4.3, inStock: true, brand: 'Britannia', category: 'bakery', shelfLife: 5, unit: '400g' },
        { platform: 'bigbasket', name: 'Modern White Bread 400g', price: 40, rating: 4.2, inStock: true, brand: 'Modern', category: 'bakery', shelfLife: 5, unit: '400g' },
        { platform: 'blinkit', name: 'Harvest Gold Bread 400g', price: 48, rating: 4.4, inStock: true, brand: 'Harvest Gold', category: 'bakery', shelfLife: 5, unit: '400g' }
    ],
    'pav': [
        { platform: 'bigbasket', name: 'Pav Bread 6 pcs', price: 25, rating: 4.3, inStock: true, brand: 'Local', category: 'bakery', shelfLife: 3, unit: '6 pcs' },
        { platform: 'blinkit', name: 'Fresh Pav 8 pcs', price: 32, rating: 4.4, inStock: true, brand: 'Blinkit', category: 'bakery', shelfLife: 3, unit: '8 pcs' }
    ],
    'cake': [
        { platform: 'bigbasket', name: 'Britannia Fruit Cake 250g', price: 85, rating: 4.4, inStock: true, brand: 'Britannia', category: 'bakery', shelfLife: 30, unit: '250g' },
        { platform: 'amazon', name: 'Monginis Chocolate Cake 500g', price: 350, rating: 4.5, inStock: true, brand: 'Monginis', category: 'bakery', shelfLife: 5, unit: '500g' }
    ],
    'rusk': [
        { platform: 'bigbasket', name: 'Britannia Toastea Rusk 300g', price: 45, rating: 4.4, inStock: true, brand: 'Britannia', category: 'bakery', shelfLife: 90, unit: '300g' },
        { platform: 'amazon', name: 'Parle Rusk 600g', price: 75, rating: 4.3, inStock: true, brand: 'Parle', category: 'bakery', shelfLife: 90, unit: '600g' }
    ],

    // ===================== CLEANING PRODUCTS =====================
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
    'floor cleaner': [
        { platform: 'amazon', name: 'Lizol Disinfectant Floor Cleaner 1L', price: 195, rating: 4.5, inStock: true, brand: 'Lizol', category: 'cleaning', shelfLife: 730, unit: '1L' },
        { platform: 'bigbasket', name: 'Dettol Floor Cleaner 1L', price: 215, rating: 4.6, inStock: true, brand: 'Dettol', category: 'cleaning', shelfLife: 730, unit: '1L' }
    ],
    'toilet cleaner': [
        { platform: 'amazon', name: 'Harpic Toilet Cleaner 1L', price: 155, rating: 4.5, inStock: true, brand: 'Harpic', category: 'cleaning', shelfLife: 730, unit: '1L' },
        { platform: 'bigbasket', name: 'Harpic Power Plus 1L', price: 165, rating: 4.6, inStock: true, brand: 'Harpic', category: 'cleaning', shelfLife: 730, unit: '1L' }
    ],
    'phenyl': [
        { platform: 'bigbasket', name: 'Dettol Antiseptic Liquid 1L', price: 285, rating: 4.6, inStock: true, brand: 'Dettol', category: 'cleaning', shelfLife: 730, unit: '1L' },
        { platform: 'amazon', name: 'Savlon Antiseptic 1L', price: 265, rating: 4.5, inStock: true, brand: 'Savlon', category: 'cleaning', shelfLife: 730, unit: '1L' }
    ],
    'garbage bags': [
        { platform: 'amazon', name: 'Ezee Garbage Bags 90 pcs', price: 199, rating: 4.4, inStock: true, brand: 'Ezee', category: 'cleaning', shelfLife: 730, unit: '90 pcs' },
        { platform: 'bigbasket', name: 'BB Home Garbage Bags 90 pcs', price: 175, rating: 4.3, inStock: true, brand: 'BB', category: 'cleaning', shelfLife: 730, unit: '90 pcs' }
    ],
    'scrubber': [
        { platform: 'amazon', name: 'Scotch Brite Scrub Pad 3 pcs', price: 75, rating: 4.5, inStock: true, brand: 'Scotch Brite', category: 'cleaning', shelfLife: 730, unit: '3 pcs' },
        { platform: 'bigbasket', name: 'Vim Steel Scrubber 3 pcs', price: 55, rating: 4.4, inStock: true, brand: 'Vim', category: 'cleaning', shelfLife: 730, unit: '3 pcs' }
    ],

    // ===================== PERSONAL CARE =====================
    'soap': [
        { platform: 'amazon', name: 'Dettol Soap 125g x 4', price: 185, rating: 4.5, inStock: true, brand: 'Dettol', category: 'personal', shelfLife: 730, unit: '4 pcs' },
        { platform: 'bigbasket', name: 'Lifebuoy Total 10 125g x 4', price: 145, rating: 4.4, inStock: true, brand: 'Lifebuoy', category: 'personal', shelfLife: 730, unit: '4 pcs' },
        { platform: 'jiomart', name: 'Lux Beauty Soap 150g x 4', price: 175, rating: 4.3, inStock: true, brand: 'Lux', category: 'personal', shelfLife: 730, unit: '4 pcs' }
    ],
    'shampoo': [
        { platform: 'amazon', name: 'Head & Shoulders 650ml', price: 450, rating: 4.5, inStock: true, brand: 'Head & Shoulders', category: 'personal', shelfLife: 730, unit: '650ml' },
        { platform: 'flipkart', name: 'Dove Shampoo 650ml', price: 420, rating: 4.6, inStock: true, brand: 'Dove', category: 'personal', shelfLife: 730, unit: '650ml' },
        { platform: 'bigbasket', name: 'Clinic Plus 650ml', price: 320, rating: 4.3, inStock: true, brand: 'Clinic Plus', category: 'personal', shelfLife: 730, unit: '650ml' }
    ],
    'conditioner': [
        { platform: 'amazon', name: 'Dove Conditioner 180ml', price: 185, rating: 4.5, inStock: true, brand: 'Dove', category: 'personal', shelfLife: 730, unit: '180ml' },
        { platform: 'bigbasket', name: 'Tresemme Conditioner 190ml', price: 195, rating: 4.5, inStock: true, brand: 'Tresemme', category: 'personal', shelfLife: 730, unit: '190ml' }
    ],
    'toothpaste': [
        { platform: 'amazon', name: 'Colgate MaxFresh 300g', price: 185, rating: 4.5, inStock: true, brand: 'Colgate', category: 'personal', shelfLife: 730, unit: '300g' },
        { platform: 'bigbasket', name: 'Pepsodent 300g', price: 145, rating: 4.4, inStock: true, brand: 'Pepsodent', category: 'personal', shelfLife: 730, unit: '300g' },
        { platform: 'jiomart', name: 'Sensodyne 150g', price: 220, rating: 4.6, inStock: true, brand: 'Sensodyne', category: 'personal', shelfLife: 730, unit: '150g' }
    ],
    'toothbrush': [
        { platform: 'amazon', name: 'Oral B Toothbrush 4 pack', price: 145, rating: 4.5, inStock: true, brand: 'Oral B', category: 'personal', shelfLife: 730, unit: '4 pcs' },
        { platform: 'bigbasket', name: 'Colgate Toothbrush 6 pack', price: 165, rating: 4.4, inStock: true, brand: 'Colgate', category: 'personal', shelfLife: 730, unit: '6 pcs' }
    ],
    'body lotion': [
        { platform: 'amazon', name: 'Nivea Body Lotion 400ml', price: 285, rating: 4.5, inStock: true, brand: 'Nivea', category: 'personal', shelfLife: 730, unit: '400ml' },
        { platform: 'bigbasket', name: 'Vaseline Body Lotion 400ml', price: 275, rating: 4.5, inStock: true, brand: 'Vaseline', category: 'personal', shelfLife: 730, unit: '400ml' }
    ],
    'face wash': [
        { platform: 'amazon', name: 'Himalaya Neem Face Wash 200ml', price: 185, rating: 4.5, inStock: true, brand: 'Himalaya', category: 'personal', shelfLife: 730, unit: '200ml' },
        { platform: 'bigbasket', name: 'Clean & Clear Face Wash 150ml', price: 165, rating: 4.4, inStock: true, brand: 'Clean & Clear', category: 'personal', shelfLife: 730, unit: '150ml' }
    ],
    'hair oil': [
        { platform: 'amazon', name: 'Parachute Advansed Aloe Vera 300ml', price: 165, rating: 4.5, inStock: true, brand: 'Parachute', category: 'personal', shelfLife: 730, unit: '300ml' },
        { platform: 'bigbasket', name: 'Dabur Amla Hair Oil 450ml', price: 185, rating: 4.5, inStock: true, brand: 'Dabur', category: 'personal', shelfLife: 730, unit: '450ml' }
    ],
    'razor': [
        { platform: 'amazon', name: 'Gillette Guard Razor 6 pack', price: 250, rating: 4.5, inStock: true, brand: 'Gillette', category: 'personal', shelfLife: 730, unit: '6 pcs' },
        { platform: 'bigbasket', name: 'Gillette Mach3 Cartridge 4 pack', price: 525, rating: 4.6, inStock: true, brand: 'Gillette', category: 'personal', shelfLife: 730, unit: '4 pcs' }
    ],
    'sanitary pads': [
        { platform: 'amazon', name: 'Whisper Ultra Clean XL 50 pads', price: 385, rating: 4.6, inStock: true, brand: 'Whisper', category: 'personal', shelfLife: 730, unit: '50 pcs' },
        { platform: 'bigbasket', name: 'Stayfree Secure XL 40 pads', price: 295, rating: 4.5, inStock: true, brand: 'Stayfree', category: 'personal', shelfLife: 730, unit: '40 pcs' }
    ],
    'diapers': [
        { platform: 'amazon', name: 'Pampers All Round Protection L 64 pcs', price: 1199, rating: 4.6, inStock: true, brand: 'Pampers', category: 'personal', shelfLife: 730, unit: '64 pcs' },
        { platform: 'bigbasket', name: 'Huggies Wonder Pants L 50 pcs', price: 899, rating: 4.5, inStock: true, brand: 'Huggies', category: 'personal', shelfLife: 730, unit: '50 pcs' }
    ],

    // ===================== STATIONERY =====================
    'notebook': [
        { platform: 'amazon', name: 'Classmate Notebook 180 pages 6 pack', price: 270, rating: 4.5, inStock: true, brand: 'Classmate', category: 'stationery', shelfLife: 730, unit: '6 pcs' },
        { platform: 'flipkart', name: 'Navneet Notebook 200 pages 5 pack', price: 245, rating: 4.4, inStock: true, brand: 'Navneet', category: 'stationery', shelfLife: 730, unit: '5 pcs' }
    ],
    'pen': [
        { platform: 'amazon', name: 'Cello Gripper Ball Pen 20 pcs', price: 140, rating: 4.4, inStock: true, brand: 'Cello', category: 'stationery', shelfLife: 730, unit: '20 pcs' },
        { platform: 'flipkart', name: 'Reynolds 045 Pen 20 pcs', price: 160, rating: 4.5, inStock: true, brand: 'Reynolds', category: 'stationery', shelfLife: 730, unit: '20 pcs' }
    ],
    'pencil': [
        { platform: 'amazon', name: 'Natraj Pencil HB 10 pcs', price: 45, rating: 4.4, inStock: true, brand: 'Natraj', category: 'stationery', shelfLife: 730, unit: '10 pcs' },
        { platform: 'flipkart', name: 'Apsara Pencil 10 pcs', price: 55, rating: 4.5, inStock: true, brand: 'Apsara', category: 'stationery', shelfLife: 730, unit: '10 pcs' }
    ],
    'eraser': [
        { platform: 'amazon', name: 'Apsara Non Dust Eraser 20 pcs', price: 60, rating: 4.4, inStock: true, brand: 'Apsara', category: 'stationery', shelfLife: 730, unit: '20 pcs' },
        { platform: 'flipkart', name: 'Natraj Eraser 20 pcs', price: 50, rating: 4.3, inStock: true, brand: 'Natraj', category: 'stationery', shelfLife: 730, unit: '20 pcs' }
    ],
    'sharpener': [
        { platform: 'amazon', name: 'Natraj Sharpener 10 pcs', price: 35, rating: 4.3, inStock: true, brand: 'Natraj', category: 'stationery', shelfLife: 730, unit: '10 pcs' },
        { platform: 'flipkart', name: 'Apsara Sharpener 10 pcs', price: 40, rating: 4.4, inStock: true, brand: 'Apsara', category: 'stationery', shelfLife: 730, unit: '10 pcs' }
    ],
    'ruler': [
        { platform: 'amazon', name: 'Maped Ruler 30cm 5 pcs', price: 75, rating: 4.4, inStock: true, brand: 'Maped', category: 'stationery', shelfLife: 730, unit: '5 pcs' },
        { platform: 'flipkart', name: 'Classmate Ruler Set', price: 65, rating: 4.3, inStock: true, brand: 'Classmate', category: 'stationery', shelfLife: 730, unit: '1 set' }
    ],
    'glue': [
        { platform: 'amazon', name: 'Fevicol MR 200g', price: 85, rating: 4.6, inStock: true, brand: 'Fevicol', category: 'stationery', shelfLife: 730, unit: '200g' },
        { platform: 'flipkart', name: 'Fevistik Glue Stick 22g x 5', price: 145, rating: 4.5, inStock: true, brand: 'Fevistik', category: 'stationery', shelfLife: 730, unit: '5 pcs' }
    ],
    'tape': [
        { platform: 'amazon', name: 'Cello Tape 1 inch 6 rolls', price: 95, rating: 4.4, inStock: true, brand: 'Generic', category: 'stationery', shelfLife: 730, unit: '6 rolls' },
        { platform: 'flipkart', name: 'Scotch Tape 1 inch 6 rolls', price: 135, rating: 4.5, inStock: true, brand: '3M', category: 'stationery', shelfLife: 730, unit: '6 rolls' }
    ],
    'scissors': [
        { platform: 'amazon', name: 'Faber Castell Scissors', price: 75, rating: 4.5, inStock: true, brand: 'Faber Castell', category: 'stationery', shelfLife: 730, unit: '1 pc' },
        { platform: 'flipkart', name: 'Kangaro Scissors', price: 65, rating: 4.4, inStock: true, brand: 'Kangaro', category: 'stationery', shelfLife: 730, unit: '1 pc' }
    ],
    'stapler': [
        { platform: 'amazon', name: 'Kangaro Stapler No.10', price: 85, rating: 4.4, inStock: true, brand: 'Kangaro', category: 'stationery', shelfLife: 730, unit: '1 pc' },
        { platform: 'flipkart', name: 'Kangaro Stapler with Pins', price: 125, rating: 4.5, inStock: true, brand: 'Kangaro', category: 'stationery', shelfLife: 730, unit: '1 set' }
    ],
    'stapler pins': [
        { platform: 'amazon', name: 'Kangaro Stapler Pins No.10 10 boxes', price: 95, rating: 4.4, inStock: true, brand: 'Kangaro', category: 'stationery', shelfLife: 730, unit: '10 boxes' },
        { platform: 'flipkart', name: 'Stapler Pins No.24/6 5 boxes', price: 75, rating: 4.3, inStock: true, brand: 'Generic', category: 'stationery', shelfLife: 730, unit: '5 boxes' }
    ],
    'marker': [
        { platform: 'amazon', name: 'Camlin Permanent Marker 10 pcs', price: 185, rating: 4.5, inStock: true, brand: 'Camlin', category: 'stationery', shelfLife: 730, unit: '10 pcs' },
        { platform: 'flipkart', name: 'Luxor Highlighter 5 colors', price: 115, rating: 4.5, inStock: true, brand: 'Luxor', category: 'stationery', shelfLife: 730, unit: '5 pcs' }
    ],
    'sketch pen': [
        { platform: 'amazon', name: 'Faber Castell Sketch Pens 24 shades', price: 145, rating: 4.6, inStock: true, brand: 'Faber Castell', category: 'stationery', shelfLife: 730, unit: '24 pcs' },
        { platform: 'flipkart', name: 'Camlin Sketch Pens 24 shades', price: 125, rating: 4.5, inStock: true, brand: 'Camlin', category: 'stationery', shelfLife: 730, unit: '24 pcs' }
    ],
    'crayons': [
        { platform: 'amazon', name: 'Camel Wax Crayons 24 shades', price: 85, rating: 4.5, inStock: true, brand: 'Camel', category: 'stationery', shelfLife: 730, unit: '24 pcs' },
        { platform: 'flipkart', name: 'Faber Castell Crayons 24 shades', price: 95, rating: 4.6, inStock: true, brand: 'Faber Castell', category: 'stationery', shelfLife: 730, unit: '24 pcs' }
    ],
    'color pencils': [
        { platform: 'amazon', name: 'Faber Castell Color Pencils 24 shades', price: 195, rating: 4.6, inStock: true, brand: 'Faber Castell', category: 'stationery', shelfLife: 730, unit: '24 pcs' },
        { platform: 'flipkart', name: 'Camel Color Pencils 24 shades', price: 175, rating: 4.5, inStock: true, brand: 'Camel', category: 'stationery', shelfLife: 730, unit: '24 pcs' }
    ],

    // ===================== PAPER PRODUCTS =====================
    'tissues': [
        { platform: 'amazon', name: 'Origami Facial Tissue 200 pulls x 4', price: 375, rating: 4.5, inStock: true, brand: 'Origami', category: 'paper', shelfLife: 730, unit: '4 boxes' },
        { platform: 'bigbasket', name: 'Kleenex Facial Tissues 200 x 2', price: 295, rating: 4.6, inStock: true, brand: 'Kleenex', category: 'paper', shelfLife: 730, unit: '2 boxes' }
    ],
    'toilet paper': [
        { platform: 'amazon', name: 'Origami Toilet Roll 12 pack', price: 425, rating: 4.5, inStock: true, brand: 'Origami', category: 'paper', shelfLife: 730, unit: '12 rolls' },
        { platform: 'bigbasket', name: 'Scott Toilet Paper 12 pack', price: 485, rating: 4.6, inStock: true, brand: 'Scott', category: 'paper', shelfLife: 730, unit: '12 rolls' }
    ],
    'kitchen roll': [
        { platform: 'amazon', name: 'Scott Kitchen Towel 4 rolls', price: 295, rating: 4.5, inStock: true, brand: 'Scott', category: 'paper', shelfLife: 730, unit: '4 rolls' },
        { platform: 'bigbasket', name: 'Origami Kitchen Roll 2 pack', price: 195, rating: 4.4, inStock: true, brand: 'Origami', category: 'paper', shelfLife: 730, unit: '2 rolls' }
    ],
    'napkins': [
        { platform: 'amazon', name: 'Origami Napkins 100 pcs x 2', price: 185, rating: 4.4, inStock: true, brand: 'Origami', category: 'paper', shelfLife: 730, unit: '2 packs' },
        { platform: 'bigbasket', name: 'Soft Paper Napkins 100 pcs', price: 75, rating: 4.3, inStock: true, brand: 'Generic', category: 'paper', shelfLife: 730, unit: '100 pcs' }
    ],
    'aluminium foil': [
        { platform: 'amazon', name: 'Hindalco Aluminium Foil 9m', price: 95, rating: 4.4, inStock: true, brand: 'Hindalco', category: 'paper', shelfLife: 730, unit: '9m' },
        { platform: 'bigbasket', name: 'Fresh Wrap Foil 18m', price: 165, rating: 4.5, inStock: true, brand: 'Fresh Wrap', category: 'paper', shelfLife: 730, unit: '18m' }
    ],
    'cling wrap': [
        { platform: 'amazon', name: 'Fresh Wrap Cling Film 30m', price: 125, rating: 4.4, inStock: true, brand: 'Fresh Wrap', category: 'paper', shelfLife: 730, unit: '30m' },
        { platform: 'bigbasket', name: 'Glad Cling Wrap 60m', price: 225, rating: 4.5, inStock: true, brand: 'Glad', category: 'paper', shelfLife: 730, unit: '60m' }
    ],

    // ===================== FROZEN & READY TO EAT =====================
    'frozen peas': [
        { platform: 'bigbasket', name: 'Safal Frozen Green Peas 1kg', price: 145, rating: 4.5, inStock: true, brand: 'Safal', category: 'frozen', shelfLife: 365, unit: '1kg' },
        { platform: 'amazon', name: 'McCain Green Peas 1kg', price: 155, rating: 4.4, inStock: true, brand: 'McCain', category: 'frozen', shelfLife: 365, unit: '1kg' }
    ],
    'frozen corn': [
        { platform: 'bigbasket', name: 'Safal Frozen Sweet Corn 500g', price: 95, rating: 4.5, inStock: true, brand: 'Safal', category: 'frozen', shelfLife: 365, unit: '500g' },
        { platform: 'amazon', name: 'McCain Sweet Corn 500g', price: 105, rating: 4.4, inStock: true, brand: 'McCain', category: 'frozen', shelfLife: 365, unit: '500g' }
    ],
    'french fries': [
        { platform: 'bigbasket', name: 'McCain French Fries 750g', price: 195, rating: 4.5, inStock: true, brand: 'McCain', category: 'frozen', shelfLife: 365, unit: '750g' },
        { platform: 'amazon', name: 'McCain Smiles 415g', price: 145, rating: 4.6, inStock: true, brand: 'McCain', category: 'frozen', shelfLife: 365, unit: '415g' }
    ],
    'ice cream': [
        { platform: 'bigbasket', name: 'Amul Ice Cream Vanilla 1L', price: 195, rating: 4.5, inStock: true, brand: 'Amul', category: 'frozen', shelfLife: 180, unit: '1L' },
        { platform: 'blinkit', name: 'Kwality Walls Cornetto 4 pack', price: 180, rating: 4.6, inStock: true, brand: 'Kwality Walls', category: 'frozen', shelfLife: 180, unit: '4 pcs' }
    ],
    'ready to eat': [
        { platform: 'amazon', name: 'MTR Ready to Eat Pulao 300g', price: 95, rating: 4.4, inStock: true, brand: 'MTR', category: 'frozen', shelfLife: 365, unit: '300g' },
        { platform: 'bigbasket', name: 'Haldirams Paneer Tikka 300g', price: 185, rating: 4.5, inStock: true, brand: 'Haldirams', category: 'frozen', shelfLife: 180, unit: '300g' }
    ],

    // ===================== MEDICAL & FIRST AID =====================
    'bandage': [
        { platform: 'amazon', name: 'Johnson Band-Aid 100 strips', price: 175, rating: 4.5, inStock: true, brand: 'Johnson', category: 'medical', shelfLife: 730, unit: '100 pcs' },
        { platform: 'bigbasket', name: 'Band-Aid Flexible 50 strips', price: 125, rating: 4.4, inStock: true, brand: 'Johnson', category: 'medical', shelfLife: 730, unit: '50 pcs' }
    ],
    'cotton': [
        { platform: 'amazon', name: 'Johnsons Cotton Balls 50 pcs', price: 95, rating: 4.4, inStock: true, brand: 'Johnson', category: 'medical', shelfLife: 730, unit: '50 pcs' },
        { platform: 'bigbasket', name: 'Surgical Cotton 100g', price: 75, rating: 4.3, inStock: true, brand: 'Generic', category: 'medical', shelfLife: 730, unit: '100g' }
    ],
    'antiseptic cream': [
        { platform: 'amazon', name: 'Burnol Antiseptic Cream 20g', price: 75, rating: 4.5, inStock: true, brand: 'Burnol', category: 'medical', shelfLife: 730, unit: '20g' },
        { platform: 'bigbasket', name: 'Dettol Antiseptic Cream 20g', price: 85, rating: 4.5, inStock: true, brand: 'Dettol', category: 'medical', shelfLife: 730, unit: '20g' }
    ],
    'pain relief': [
        { platform: 'amazon', name: 'Moov Pain Relief Spray 80g', price: 195, rating: 4.5, inStock: true, brand: 'Moov', category: 'medical', shelfLife: 730, unit: '80g' },
        { platform: 'bigbasket', name: 'Volini Pain Relief Gel 50g', price: 165, rating: 4.5, inStock: true, brand: 'Volini', category: 'medical', shelfLife: 730, unit: '50g' }
    ],
    'hand sanitizer': [
        { platform: 'amazon', name: 'Dettol Hand Sanitizer 500ml', price: 245, rating: 4.5, inStock: true, brand: 'Dettol', category: 'medical', shelfLife: 730, unit: '500ml' },
        { platform: 'bigbasket', name: 'Lifebuoy Hand Sanitizer 500ml', price: 215, rating: 4.4, inStock: true, brand: 'Lifebuoy', category: 'medical', shelfLife: 730, unit: '500ml' }
    ],
    'mask': [
        { platform: 'amazon', name: 'N95 Face Mask 10 pcs', price: 195, rating: 4.4, inStock: true, brand: 'Generic', category: 'medical', shelfLife: 730, unit: '10 pcs' },
        { platform: 'bigbasket', name: 'Surgical Mask 50 pcs', price: 175, rating: 4.3, inStock: true, brand: 'Generic', category: 'medical', shelfLife: 730, unit: '50 pcs' }
    ]
};

module.exports = productDatabase;
