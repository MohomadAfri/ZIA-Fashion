const products = [
    {
        id: 1,
        name: "Shadow Tech Jacket",
        category: "Men",
        price: 249.99,
        image: "https://images.unsplash.com/photo-1550246140-5119ae4790b8?q=80&w=600&auto=format&fit=crop",
        description: "Premium waterproof techwear jacket with neon accents and multiple utility pockets. Perfect for urban exploration.",
        featured: true,
        reviews: [
            { user: "Alex K.", rating: 5, comment: "Insane quality. The neon glow is subtle but looks amazing at night.", date: "2026-03-15" },
            { user: "Sarah J.", rating: 4, comment: "Great fit, a bit expensive but worth it for the performance.", date: "2026-03-20" }
        ]
    },
    {
        id: 2,
        name: "Neon Flux Sneakers",
        category: "Shoes",
        price: 189.99,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop",
        description: "Lightweight running sneakers with reactive cushioning and luminescent side panels.",
        featured: true,
        reviews: [
            { user: "Mike D.", rating: 5, comment: "Most comfortable shoes I've ever owned. The glow is fire.", date: "2026-04-01" }
        ]
    },
    {
        id: 3,
        name: "Cyber Punk Tee",
        category: "Men",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=600&auto=format&fit=crop",
        description: "Oversized heavy cotton tee with reflective holographic print.",
        featured: false,
        reviews: []
    },
    {
        id: 4,
        name: "Midnight Silk Dress",
        category: "Women",
        price: 129.99,
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=600&auto=format&fit=crop",
        description: "Elegant deep-black silk dress with a minimalist aesthetic and premium finish.",
        featured: true,
        reviews: [
            { user: "Elena R.", rating: 5, comment: "Breathtaking dress. Wore it to a gala and got constant compliments.", date: "2026-02-12" }
        ]
    },
    {
        id: 5,
        name: "Carbon Fiber Watch",
        category: "Accessories",
        price: 299.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop",
        description: "Military-grade carbon fiber casing with sapphire crystal glass and digital neon display.",
        featured: true,
        reviews: [
            { user: "Thomas V.", rating: 4, comment: "Solid build. A bit heavy but feels very premium.", date: "2026-01-05" }
        ]
    },
    {
        id: 6,
        name: "Lunar Joggers",
        category: "Women",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1620331311520-246422fd82f9?q=80&w=600&auto=format&fit=crop",
        description: "Reflective joggers designed for both comfort and high-visibility style.",
        featured: false,
        reviews: []
    },
    {
        id: 7,
        name: "Obsidian Handbag",
        category: "Accessories",
        price: 159.99,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=600&auto=format&fit=crop",
        description: "Matte black leather handbag with custom hardware and purple interior lining.",
        featured: false,
        reviews: []
    },
    {
        id: 8,
        name: "The Midnight Sapphire Blazer",
        category: "Men",
        price: 249.99,
        image: "assets/images/court.png",
        description: "A tailored midnight blue blazer with subtle sapphire undertones, crafted from premium wool blend.",
        featured: false,
        reviews: []
    },
    {
        id: 9,
        name: "Aero Glide Heels",
        category: "Women",
        price: 149.99,
        image: "assets/images/heels.png",
        description: "Futuristic high heels with carbon-fiber support and breathable mesh panels.",
        featured: false,
        reviews: []
    },
    {
        id: 10,
        name: "Indigo Slate Denim",
        category: "Men",
        price: 219.99,
        image: "assets/images/denim.png",
        description: "A foundational piece for any modern wardrobe.",
        featured: true,
        reviews: [
            { user: "Julian X.", rating: 5, comment: "Bold statement piece. The structure is incredible.", date: "2026-04-10" }
        ]
    },
    {
        id: 11,
        name: "Royal Forest Tea Dress",
        category: "Women",
        price: 285.99,
        image: "assets/images/gown.png",
        description: "The Royal Forest Tea Dress is designed with a tailored bodice and a sweeping A-line skirt.",
        featured: true,
        reviews: [
            { user: "Leo M.", rating: 5, comment: "The drape on this dress is perfectly balanced. Highly recommended for formal tech-events.", date: "2026-04-10" }
        ]
    },
    {
        id: 12,
        name: "Crimson Heirloom Satchel",
        category: "Accessories",
        price: 185.99,
        image: "assets/images/handbag.png",
        description: "A structured pebbled-leather satchel in deep burgundy featuring a signature gold padlock and versatile crossbody strap.",
        featured: true,
        reviews: [
            { user: "Cassandra W.", rating: 5, comment: "Superior leather quality. The gold padlock is a stunning detail.", date: "2026-04-12" }
        ]
    },
    {
        id: 13,
        name: "Royal Oak Leather Oxfords",
        category: "Shoes",
        price: 219.99,
        image: "assets/images/shoesss.png",
        description: "Classic brown leather Oxford shoes crafted for timeless elegance and all-day sophistication.",
        featured: true,
        reviews: []
    },
    {
        id: 14,
        name: "AURUM Cat-Eye Sunglasses",
        category: "Accessories",
        price: 349.99,
        image: "assets/images/sunglass.png",
        description: "Meticulously crafted with a luxurious gold-plated titanium frame and premium hand-polished tortoiseshell acetate details.",
        featured: false,
        reviews: []
    },
    {
        id: 15,
        name: "Void Kimono Tunic",
        category: "Women",
        price: 189.99,
        image: "https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?q=80&w=600&auto=format&fit=crop",
        description: "A specialized long-form kimono tunic for women, featuring structured shoulders and a minimalist wrap design.",
        featured: false,
        reviews: []
    },
    {
        id: 16,
        name: "Obsidian Longline Robe",
        category: "Women",
        price: 245.00,
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop",
        description: "Floor-length tactical robe with integrated utility belts and a breathable high-tech fabric blend.",
        featured: true,
        reviews: []
    },
    {
        id: 17,
        name: "Aeon Heathered Fleece Zip Hoodie",
        category: "Men",
        price: 149.00,
        image: "assets/images/jack.png",
        description: "Meticulously crafted from a soft, marled fleece blend, featuring robust metal hardware and a refined fit.",
        featured: false,
        reviews: []
    },
    {
        id: 18,
        name: "Midnight Luxe Stiletto Heels",
        category: "Women",
        price: 229.99,
        image: "assets/images/heelsss.png",
        description: "Sleek black patent stiletto heels with a bold red sole, designed to deliver elegance and confidence.",
        featured: true,
        reviews: []
    },
    {
        id: 19,
        name: "Celestial Draped Satin Gown",
        category: "Women",
        price: 669.99,
        image: "assets/images/party wear.png",
        description: "Meticulously crafted with intricate beadwork across the bodice and sleeves, cascading into fluid, draped navy satin.",
        featured: true,
        reviews: []
    },
    {
        id: 20,
        name: "Superfine Cotton Shirt",
        category: "Men",
        price: 189.99,
        image: "assets/images/shirt.png",
        description: "A classic, versatile piece essential for any formal wardrobe.",
        featured: false,
        reviews: [
            { user: "Rick O.", rating: 4, comment: "Pockets for everything. Great for concerts.", date: "2026-03-30" }
        ]
    },
    {
        id: 21,
        name: "Zenith Crop Top",
        category: "Women",
        price: 59.99,
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=600&auto=format&fit=crop",
        description: "High-neck technical crop top with moisture-wicking properties and reflective logo.",
        featured: false,
        reviews: []
    },
    {
        id: 22,
        name: "Gravity boots MK-I",
        category: "Shoes",
        price: 269.99,
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=600&auto=format&fit=crop",
        description: "Heavy-duty tactical boots with reinforced plating and quick-lace system.",
        featured: true,
        reviews: []
    },
    {
        id: 23,
        name: "Aethel 'Onyx' Trainer",
        category: "Shoes",
        price: 195.99,
        image: "assets/images/shoess.png",
        description: "Meticulously crafted from a sophisticated blend of matte leather, technical mesh, and plush black suede.",
        featured: true,
        reviews: []
    },
    {
        id: 24,
        name: "Essential Navy Classic Tee",
        category: "Men",
        price: 99.99,
        image: "assets/images/t shirt.png",
        description: "Minimalist navy t-shirt crafted for everyday comfort with a clean, premium finish.",
        featured: true,
        reviews: [
            { user: "Marcus T.", rating: 5, comment: "Best basic tee I own. The navy is deep and doesn't fade.", date: "2026-04-14" }
        ]
    },
    {
        id: 25,
        name: "Party Wear Navy Dress",
        category: "Women",
        price: 89.99,
        image: "assets/images/kit.png",
        description: "An impeccably tailored navy crepe dress featuring a minimalist silhouette and a gracefully cinched waist.",
        featured: false,
        reviews: []
    },
];

export default products;
