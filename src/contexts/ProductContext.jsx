import { createContext, useState, useEffect, useContext } from 'react';

const ProductContext = createContext();

const MOCK_PRODUCTS = [
    { id: 1, name: "Fresh Brown Eggs (Dozen)", price: 80, originalPrice: 95, stock: 50, rating: 4.8, reviews: 124, prepTime: '15-20 mins', description: "Farm fresh brown eggs, rich in protein.", image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=600&q=80", category: "egg", badge: "Bestseller" },
    { id: 2, name: "Premium Broiler Chicken", price: 210, originalPrice: 250, stock: 30, rating: 4.5, reviews: 89, prepTime: '30-40 mins', description: "Tender processed chicken meat, skinless and cleaned.", image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=600&q=80", category: "chicken" },
    { id: 3, name: "Organic Country Chicken", price: 340, stock: 15, rating: 4.9, reviews: 210, prepTime: '45-50 mins', description: "Free-range country chicken, full of authentic flavor.", image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=600&q=80", category: "chicken", badge: "Premium" },
    { id: 4, name: "NutriRich Poultry Feed (50kg)", price: 1450, originalPrice: 1600, stock: 10, rating: 4.2, reviews: 45, prepTime: 'Same day', description: "High-nutrition feed for optimal growth.", image: "https://images.unsplash.com/photo-1595856417770-ae4a65421db0?auto=format&fit=crop&w=600&q=80", category: "feed" },
    { id: 5, name: "White Eggs (Tray - 30pcs)", price: 180, stock: 100, rating: 4.6, reviews: 312, prepTime: '15-20 mins', description: "Clean, farm-fresh white eggs in a protective tray.", image: "https://images.unsplash.com/photo-1569288052389-dac9b01c9c05?auto=format&fit=crop&w=600&q=80", category: "egg", badge: "Great Value" },
    { id: 6, name: "Chicken Wings (1kg)", price: 260, originalPrice: 300, stock: 25, rating: 4.7, reviews: 156, prepTime: '20-30 mins', description: "Fresh chicken wings, perfect for grilling.", image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6af?auto=format&fit=crop&w=600&q=80", category: "chicken" },
];

const INITIAL_LIVE_STOCK = [
    {
        id: 'live_broiler',
        name: "Live Broiler Chicken",
        category: "live",
        isLive: true,
        avgWeight: 2.2,
        pricePerKg: 140,
        availableBirds: 40,
        status: "Live",
        description: "Healthy, active broiler chickens. Sold alive by weight.",
        image: "https://images.unsplash.com/photo-1548550023-2af3ccebb38a?auto=format&fit=crop&w=600&q=80",
        rating: 4.6,
        reviews: 32,
        prepTime: 'Instant Pickup',
        badge: "Live Bird"
    },
    {
        id: 'live_country',
        name: "Live Country Chicken (Nattu Kozhi)",
        category: "live",
        isLive: true,
        avgWeight: 1.5,
        pricePerKg: 320,
        availableBirds: 15,
        status: "Live",
        description: "Authentic free-range country chickens. Premium quality.",
        image: "https://images.unsplash.com/photo-1563213564-9b8b0e50f5ef?auto=format&fit=crop&w=600&q=80",
        rating: 4.9,
        reviews: 88,
        prepTime: 'Instant Pickup',
        badge: "Premium Live"
    }
];

export function ProductProvider({ children }) {
    const [products, setProducts] = useState(MOCK_PRODUCTS);

    // Load existing live stock from local storage, or initialize
    const [liveStock, setLiveStock] = useState(() => {
        const saved = localStorage.getItem('liveStock');
        return saved ? JSON.parse(saved) : INITIAL_LIVE_STOCK;
    });

    useEffect(() => {
        localStorage.setItem('liveStock', JSON.stringify(liveStock));
    }, [liveStock]);

    // Admin updates a live bird's stock parameters
    const updateLiveStock = (id, updates) => {
        setLiveStock(prev => prev.map(bird =>
            bird.id === id ? { ...bird, ...updates, lastUpdated: new Date().toISOString() } : bird
        ));
    };

    // Automatically decrements live birds when a checkout containing them occurs
    const reserveLiveBirds = (items) => {
        setLiveStock(prev => prev.map(bird => {
            const purchasedItem = items.find(i => i.product_id === bird.id);
            if (purchasedItem) {
                return { ...bird, availableBirds: Math.max(0, bird.availableBirds - purchasedItem.quantity) };
            }
            return bird;
        }));
    };

    return (
        <ProductContext.Provider value={{ products, liveStock, updateLiveStock, reserveLiveBirds }}>
            {children}
        </ProductContext.Provider>
    );
}

export const useProduct = () => useContext(ProductContext);
