/**
 * Movie Data for Netflix Clone
 * In a real app, this would come from an API like TMDB
 */

const movieCategories = [
    {
        id: 'trending',
        title: 'Trending Now',
        movies: [
            { id: 1, title: 'Stranger Things', poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500', backdrop: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a9?w=1920' },
            { id: 2, title: 'The Witcher', poster: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c33143?w=500', backdrop: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1920' },
            { id: 3, title: 'Money Heist', poster: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=500', backdrop: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1920' },
            { id: 4, title: 'Ozark', poster: 'https://images.unsplash.com/photo-1596727147705-54a9d1162757?w=500', backdrop: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1920' },
            { id: 5, title: 'Dark', poster: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500', backdrop: 'https://images.unsplash.com/photo-1514306191717-452fc28c7f8d?w=1920' },
            { id: 6, title: 'Narcos', poster: 'https://images.unsplash.com/photo-1533488765986-dfa2a9939acd?w=500', backdrop: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c33143?w=1920' },
            { id: 7, title: 'Black Mirror', poster: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500', backdrop: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1920' },
            { id: 8, title: 'The Crown', poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500', backdrop: 'https://images.unsplash.com/photo-1594909122849-11daa4e4d2f2?w=1920' }
        ]
    },
    {
        id: 'top-rated',
        title: 'Top Rated',
        movies: [
            { id: 9, title: 'Breaking Bad', poster: 'https://images.unsplash.com/photo-1574375927938-d5a98e8efe85?w=500', backdrop: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c33143?w=1920' },
            { id: 10, title: 'The Office', poster: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=500', backdrop: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1920' },
            { id: 11, title: 'Friends', poster: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500', backdrop: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=1920' },
            { id: 12, title: 'The Mandalorian', poster: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=500', backdrop: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=1920' },
            { id: 13, title: 'Chernobyl', poster: 'https://images.unsplash.com/photo-1533498882533-6c5db4b60754?w=500', backdrop: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1920' },
            { id: 14, title: 'True Detective', poster: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500', backdrop: 'https://images.unsplash.com/photo-1489599849927-152d9b164e26?w=1920' },
            { id: 15, title: 'Fargo', poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500', backdrop: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1920' },
            { id: 16, title: 'Mindhunter', poster: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500', backdrop: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c33143?w=1920' }
        ]
    },
    {
        id: 'action',
        title: 'Action Thrillers',
        movies: [
            { id: 17, title: 'Extraction', poster: 'https://images.unsplash.com/photo-1596725964428-78e52b40e44c?w=500', backdrop: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1920' },
            { id: 18, title: 'The Old Guard', poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500', backdrop: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c33143?w=1920' },
            { id: 19, title: '6 Underground', poster: 'https://images.unsplash.com/photo-1594909122849-11daa4e4d2f2?w=500', backdrop: 'https://images.unsplash.com/photo-1489599849927-152d9b164e26?w=1920' },
            { id: 20, title: 'Triple Frontier', poster: 'https://images.unsplash.com/photo-1574375927938-d5a98e8efe85?w=500', backdrop: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1920' },
            { id: 21, title: 'Spenser Confidential', poster: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=500', backdrop: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1920' },
            { id: 22, title: 'Project Power', poster: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500', backdrop: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1920' },
            { id: 23, title: 'Outside the Wire', poster: 'https://images.unsplash.com/photo-1533498882533-6c5db4b60754?w=500', backdrop: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1920' },
            { id: 24, title: 'Army of the Dead', poster: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500', backdrop: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c33143?w=1920' }
        ]
    },
    {
        id: 'comedy',
        title: 'Comedies',
        movies: [
            { id: 25, title: 'The Wrong Missy', poster: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500', backdrop: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=1920' },
            { id: 26, title: 'Murder Mystery', poster: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=500', backdrop: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1920' },
            { id: 27, title: 'Eurovision', poster: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500', backdrop: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1920' },
            { id: 28, title: 'Always Be My Maybe', poster: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500', backdrop: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=1920' },
            { id: 29, title: 'Isn\'t It Romantic', poster: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c33143?w=500', backdrop: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1920' },
            { id: 30, title: 'The Lovebirds', poster: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c33143?w=500', backdrop: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1920' },
            { id: 31, title: 'Desperados', poster: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500', backdrop: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c33143?w=1920' },
            { id: 32, title: 'The Kissing Booth', poster: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500', backdrop: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1920' }
        ]
    },
    {
        id: 'horror',
        title: 'Horror Movies',
        movies: [
            { id: 33, title: 'The Platform', poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500', backdrop: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1920' },
            { id: 34, title: 'Bird Box', poster: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=500', backdrop: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1920' },
            { id: 35, title: '1922', poster: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500', backdrop: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c33143?w=1920' },
            { id: 36, title: 'Gerald\'s Game', poster: 'https://images.unsplash.com/photo-1594909122849-11daa4e4d2f2?w=500', backdrop: 'https://images.unsplash.com/photo-1489599849927-152d9b164e26?w=1920' },
            { id: 37, title: 'The Ritual', poster: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=500', backdrop: 'https://images.unsplash.com/photo-1533498882533-6c5db4b60754?w=1920' },
            { id: 38, title: 'Apostle', poster: 'https://images.unsplash.com/photo-1596725964428-78e52b40e44c?w=500', backdrop: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1920' },
            { id: 39, title: 'Cargo', poster: 'https://images.unsplash.com/photo-1489599849927-152d9b164e26?w=500', backdrop: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1920' },
            { id: 40, title: 'Cam', poster: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c33143?w=500', backdrop: 'https://images.unsplash.com/photo-1574375927938-d5a98e8efe85?w=1920' }
        ]
    },
    {
        id: 'romance',
        title: 'Romance',
        movies: [
            { id: 41, title: 'To All the Boys', poster: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500', backdrop: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=1920' },
            { id: 42, title: 'The Half of It', poster: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=500', backdrop: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1920' },
            { id: 43, title: 'Set It Up', poster: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500', backdrop: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1920' },
            { id: 44, title: 'Someone Great', poster: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500', backdrop: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=1920' },
            { id: 45, title: 'The Perfect Date', poster: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c33143?w=500', backdrop: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1920' },
            { id: 46, title: 'Let It Snow', poster: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c33143?w=500', backdrop: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1920' },
            { id: 47, title: 'Sierra Burgess', poster: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500', backdrop: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c33143?w=1920' },
            { id: 48, title: 'All the Bright Places', poster: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500', backdrop: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1920' }
        ]
    }
];

// Featured movie for banner
const featuredMovie = {
    id: 1,
    title: 'Stranger Things',
    description: 'When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces in order to get him back.',
    backdrop: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a9?w=1920',
};
