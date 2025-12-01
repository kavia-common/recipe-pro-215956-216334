//
// Mock dataset for the frontend-only Recipe Pro application
// Contains demo user, ingredients, and recipes used by the client-only data layer.
//

// PUBLIC_INTERFACE
export const MOCK_DATA_VERSION = 'v1';

// PUBLIC_INTERFACE
export const demoUser = {
  id: 1,
  name: 'Demo Chef',
  email: 'demo@recipepro.local',
};

// PUBLIC_INTERFACE
export const ingredients = [
  { id: 1, name: 'Chicken Breast', category: 'Protein' },
  { id: 2, name: 'Olive Oil', category: 'Oil' },
  { id: 3, name: 'Garlic', category: 'Produce' },
  { id: 4, name: 'Onion', category: 'Produce' },
  { id: 5, name: 'Tomato', category: 'Produce' },
  { id: 6, name: 'Basil', category: 'Herbs' },
  { id: 7, name: 'Salt', category: 'Spices' },
  { id: 8, name: 'Pepper', category: 'Spices' },
  { id: 9, name: 'Pasta', category: 'Grains' },
  { id: 10, name: 'Parmesan', category: 'Dairy' },
  { id: 11, name: 'Lemon', category: 'Produce' },
  { id: 12, name: 'Butter', category: 'Dairy' },
  { id: 13, name: 'Rice', category: 'Grains' },
  { id: 14, name: 'Cumin', category: 'Spices' },
  { id: 15, name: 'Yogurt', category: 'Dairy' },
];

// A small set of 12 recipes with various cuisines/dietary for filtering
// PUBLIC_INTERFACE
export const recipes = [
  {
    id: 101,
    title: 'Garlic Lemon Chicken',
    description: 'Juicy chicken breasts with garlic and lemon butter sauce.',
    author_id: 1,
    cuisine: 'American',
    dietary: 'High-Protein',
    cooking_time: 30,
    instructions:
      '1. Season chicken. 2. Sear in olive oil. 3. Add garlic, butter, lemon juice. 4. Simmer until cooked through. 5. Serve with rice.',
    image_url: 'https://images.unsplash.com/photo-1604908554049-1b3a58e32e0b?q=80&w=1200&auto=format&fit=crop',
    nutrition: { calories: 420, protein: 38, carbs: 6, fat: 28 },
    is_featured: true,
    is_trending: true,
  },
  {
    id: 102,
    title: 'Classic Tomato Basil Pasta',
    description: 'Al dente pasta tossed with a fresh tomato-basil sauce.',
    author_id: 1,
    cuisine: 'Italian',
    dietary: 'Vegetarian',
    cooking_time: 25,
    instructions:
      '1. Boil pasta. 2. Sauté garlic and onion. 3. Add tomatoes and simmer. 4. Toss with basil and pasta. 5. Top with parmesan.',
    image_url: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=1200&auto=format&fit=crop',
    nutrition: { calories: 520, protein: 15, carbs: 80, fat: 12 },
    is_featured: true,
    is_trending: false,
  },
  {
    id: 103,
    title: 'Herbed Butter Rice',
    description: 'Fluffy rice finished with butter and fresh herbs.',
    author_id: 1,
    cuisine: 'American',
    dietary: 'Vegetarian',
    cooking_time: 20,
    instructions:
      '1. Cook rice. 2. Melt butter with herbs. 3. Fold into rice. 4. Season to taste.',
    image_url: 'https://images.unsplash.com/photo-1604908176997-4312b33e5b59?q=80&w=1200&auto=format&fit=crop',
    nutrition: { calories: 310, protein: 6, carbs: 52, fat: 8 },
    is_featured: false,
    is_trending: true,
  },
  {
    id: 104,
    title: 'Mediterranean Yogurt Chicken',
    description: 'Tangy yogurt-marinated chicken with cumin and herbs.',
    author_id: 1,
    cuisine: 'Mediterranean',
    dietary: 'High-Protein',
    cooking_time: 45,
    instructions:
      '1. Marinate chicken with yogurt, cumin, garlic, lemon. 2. Roast until done. 3. Serve with salad or rice.',
    image_url: 'https://images.unsplash.com/photo-1600626336399-1e7a1120e3ef?q=80&w=1200&auto=format&fit=crop',
    nutrition: { calories: 460, protein: 40, carbs: 8, fat: 30 },
    is_featured: false,
    is_trending: true,
  },
  {
    id: 105,
    title: 'Creamy Garlic Butter Pasta',
    description: 'Comforting pasta in a rich garlic butter sauce.',
    author_id: 1,
    cuisine: 'Italian',
    dietary: 'Vegetarian',
    cooking_time: 30,
    instructions:
      '1. Cook pasta. 2. Make sauce with butter, garlic, cream. 3. Toss pasta in sauce. 4. Top with parmesan.',
    image_url: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=1200&auto=format&fit=crop',
    nutrition: { calories: 650, protein: 20, carbs: 70, fat: 30 },
    is_featured: true,
    is_trending: true,
  },
  {
    id: 106,
    title: 'Tomato Cucumber Salad',
    description: 'Refreshing salad with tomatoes, cucumber, and basil.',
    author_id: 1,
    cuisine: 'Mediterranean',
    dietary: 'Vegan',
    cooking_time: 10,
    instructions:
      '1. Chop veggies. 2. Toss with olive oil, lemon, salt, pepper, basil. 3. Serve chilled.',
    image_url: 'https://images.unsplash.com/photo-1568152950566-c1bf43f4ab28?q=80&w=1200&auto=format&fit=crop',
    nutrition: { calories: 180, protein: 4, carbs: 16, fat: 10 },
    is_featured: false,
    is_trending: true,
  },
  {
    id: 107,
    title: 'Spiced Rice Pilaf',
    description: 'Aromatic rice pilaf with warm spices.',
    author_id: 1,
    cuisine: 'Middle Eastern',
    dietary: 'Vegan',
    cooking_time: 30,
    instructions:
      '1. Toast rice with spices. 2. Add water and simmer. 3. Fluff and serve.',
    image_url: 'https://images.unsplash.com/photo-1506368249639-73a05d6f6488?q=80&w=1200&auto=format&fit=crop',
    nutrition: { calories: 340, protein: 7, carbs: 60, fat: 6 },
    is_featured: false,
    is_trending: false,
  },
  {
    id: 108,
    title: 'Lemon Pepper Salmon',
    description: 'Baked salmon with lemon and cracked pepper.',
    author_id: 1,
    cuisine: 'American',
    dietary: 'Pescatarian',
    cooking_time: 20,
    instructions:
      '1. Season salmon. 2. Bake at 400°F/205°C for 12-15 mins. 3. Finish with lemon.',
    image_url: 'https://images.unsplash.com/photo-1610348725531-843dff563e2f?q=80&w=1200&auto=format&fit=crop',
    nutrition: { calories: 480, protein: 38, carbs: 2, fat: 34 },
    is_featured: true,
    is_trending: false,
  },
  {
    id: 109,
    title: 'Basil Pesto Pasta',
    description: 'Pasta tossed with fresh basil pesto.',
    author_id: 1,
    cuisine: 'Italian',
    dietary: 'Vegetarian',
    cooking_time: 20,
    instructions:
      '1. Cook pasta. 2. Blend basil, garlic, nuts, olive oil, parmesan. 3. Toss with pasta.',
    image_url: 'https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=1200&auto=format&fit=crop',
    nutrition: { calories: 590, protein: 18, carbs: 66, fat: 28 },
    is_featured: false,
    is_trending: true,
  },
  {
    id: 110,
    title: 'Greek Yogurt Parfait',
    description: 'Layered yogurt with fruits and granola.',
    author_id: 1,
    cuisine: 'Greek',
    dietary: 'Vegetarian',
    cooking_time: 10,
    instructions:
      '1. Layer yogurt, berries, honey, and granola. 2. Serve chilled.',
    image_url: 'https://images.unsplash.com/photo-1526318471061-1c8c4d5b0c73?q=80&w=1200&auto=format&fit=crop',
    nutrition: { calories: 320, protein: 20, carbs: 40, fat: 8 },
    is_featured: false,
    is_trending: false,
  },
  {
    id: 111,
    title: 'Simple Veggie Stir-fry',
    description: 'Quick stir-fry with seasonal vegetables.',
    author_id: 1,
    cuisine: 'Asian',
    dietary: 'Vegan',
    cooking_time: 15,
    instructions:
      '1. Heat wok. 2. Stir-fry veggies. 3. Season with soy sauce and sesame oil.',
    image_url: 'https://images.unsplash.com/photo-1526318470624-85b948e7b10e?q=80&w=1200&auto=format&fit=crop',
    nutrition: { calories: 220, protein: 6, carbs: 22, fat: 12 },
    is_featured: true,
    is_trending: false,
  },
  {
    id: 112,
    title: 'Roasted Tomato Soup',
    description: 'Comforting soup of roasted tomatoes and herbs.',
    author_id: 1,
    cuisine: 'American',
    dietary: 'Vegetarian',
    cooking_time: 40,
    instructions:
      '1. Roast tomatoes with garlic and onion. 2. Blend with stock. 3. Simmer and serve.',
    image_url: 'https://images.unsplash.com/photo-1543340713-8b1f9b3e68b0?q=80&w=1200&auto=format&fit=crop',
    nutrition: { calories: 190, protein: 5, carbs: 22, fat: 9 },
    is_featured: false,
    is_trending: true,
  },
];

// PUBLIC_INTERFACE
export function getFeaturedRecipes() {
  /** Returns featured recipes from mock dataset. */
  return recipes.filter(r => r.is_featured);
}

// PUBLIC_INTERFACE
export function getTrendingRecipes() {
  /** Returns trending recipes from mock dataset. */
  return recipes.filter(r => r.is_trending);
}
