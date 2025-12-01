import React, { useEffect, useState } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import { RecipesProvider, useRecipesStore } from './store/recipesStore';
import { SavedProvider, useSavedStore } from './store/savedStore';
import { ShoppingListProvider, useShoppingListStore } from './store/shoppingListStore';
import { MealPlanProvider, useMealPlanStore } from './store/mealPlanStore';
import { UserProvider, useUserStore } from './store/userStore';
import { fetchFeatured, fetchTrending, fetchRecipeById, fetchRecipes } from './lib/apiClient';
import { debounce } from './utils/debounce';
import { getWeekDays } from './utils/dates';
import { getFeatureFlags } from './utils/flags';

// ErrorBoundary for UX polish
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error) {
    // Could log to analytics() if enabled
    // analytics().track('frontend_error', { message: String(error) });
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="container" style={{ padding: 20 }}>
          <h2>Something went wrong.</h2>
          <pre style={{ whiteSpace: 'pre-wrap' }}>{String(this.state.error)}</pre>
          <Link to="/">Go Home</Link>
        </div>
      );
    }
    return this.props.children;
  }
}

// Layout/Header
function Navbar() {
  return (
    <nav className="navbar" style={{ display: 'flex', gap: 12, padding: 16, borderBottom: '1px solid var(--border-color)' }}>
      <Link to="/">Home</Link>
      <Link to="/recipes">Recipes</Link>
      <Link to="/saved">Saved</Link>
      <Link to="/shopping-lists">Shopping Lists</Link>
      <Link to="/meal-plans">Meal Plans</Link>
      <Link to="/settings">Settings</Link>
    </nav>
  );
}

// Loading skeleton
function Skeleton({ lines = 3 }) {
  return (
    <div aria-busy="true" aria-live="polite" className="container" style={{ padding: 16 }}>
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} style={{ height: 16, background: 'var(--border-color)', margin: '8px 0', borderRadius: 4 }} />
      ))}
    </div>
  );
}

// Home Page
function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let mounted = true;
    Promise.all([fetchFeatured(), fetchTrending()]).then(([f, t]) => {
      if (mounted) {
        setFeatured(f);
        setTrending(t);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);
  if (loading) return <Skeleton lines={6} />;
  return (
    <div className="container" style={{ padding: 16 }}>
      <h1 className="title">Recipe Pro</h1>
      <p className="subtitle">Discover, save, and plan meals — all on your device.</p>

      <section>
        <h2>Featured</h2>
        <RecipeGrid items={featured} />
      </section>

      <section>
        <h2>Trending</h2>
        <RecipeGrid items={trending} />
      </section>
    </div>
  );
}

function RecipeCard({ recipe }) {
  return (
    <div style={{ border: '1px solid var(--border-color)', borderRadius: 8, overflow: 'hidden' }}>
      <img src={recipe.image_url} alt={recipe.title} style={{ width: '100%', height: 140, objectFit: 'cover' }} />
      <div style={{ padding: 12 }}>
        <h3 style={{ margin: '4px 0' }}>{recipe.title}</h3>
        <div style={{ fontSize: 12, opacity: 0.8 }}>{recipe.cuisine} · {recipe.dietary} · {recipe.cooking_time}m</div>
        <Link className="App-link" to={`/recipes/${recipe.id}`} style={{ display: 'inline-block', marginTop: 8 }}>
          View
        </Link>
      </div>
    </div>
  );
}

function RecipeGrid({ items }) {
  return (
    <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))' }}>
      {items.map(r => <RecipeCard key={r.id} recipe={r} />)}
    </div>
  );
}

// Recipes Page with search/filter/sort
function RecipesPage() {
  const [query, setQuery] = useState('');
  const [cuisine, setCuisine] = useState('all');
  const [dietary, setDietary] = useState('all');
  const [sortBy, setSortBy] = useState('time-asc');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const doSearch = React.useMemo(
    () =>
      debounce(async (q, c, d, sort) => {
        const all = await fetchRecipes();
        const filtered = all
          .filter(r => (c === 'all' ? true : r.cuisine === c))
          .filter(r => (d === 'all' ? true : r.dietary === d))
          .filter(r => (q ? r.title.toLowerCase().includes(q.toLowerCase()) : true))
          .sort((a, b) => {
            if (sort === 'time-asc') return (a.cooking_time || 0) - (b.cooking_time || 0);
            if (sort === 'time-desc') return (b.cooking_time || 0) - (a.cooking_time || 0);
            return 0;
          });
        setData(filtered);
        setLoading(false);
      }, 200),
    []
  );

  useEffect(() => {
    setLoading(true);
    doSearch(query, cuisine, dietary, sortBy);
  }, [query, cuisine, dietary, sortBy, doSearch]);

  const uniqueCuisines = React.useMemo(() => {
    const set = new Set();
    data.forEach(r => set.add(r.cuisine));
    return ['all', ...Array.from(set)];
  }, [data]);

  const uniqueDietary = React.useMemo(() => {
    const set = new Set();
    data.forEach(r => set.add(r.dietary));
    return ['all', ...Array.from(set)];
  }, [data]);

  return (
    <div className="container" style={{ padding: 16 }}>
      <h1>Recipes</h1>
      <div style={{ display: 'grid', gap: 8, gridTemplateColumns: '1fr 160px 160px 160px' }}>
        <input
          placeholder="Search recipes..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          aria-label="Search recipes"
        />
        <select value={cuisine} onChange={e => setCuisine(e.target.value)} aria-label="Filter by cuisine">
          {uniqueCuisines.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={dietary} onChange={e => setDietary(e.target.value)} aria-label="Filter by dietary">
          {uniqueDietary.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)} aria-label="Sort by">
          <option value="time-asc">Time: Low to High</option>
          <option value="time-desc">Time: High to Low</option>
        </select>
      </div>
      {loading ? <Skeleton lines={6} /> : <RecipeGrid items={data} />}
    </div>
  );
}

// Recipe detail page
function RecipeDetailPage() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const { add } = useSavedStore();
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    fetchRecipeById(id).then(r => {
      if (mounted) {
        setRecipe(r);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, [id]);

  if (loading) return <Skeleton lines={8} />;
  if (!recipe) return <div className="container" style={{ padding: 16 }}>Recipe not found.</div>;

  return (
    <div className="container" style={{ padding: 16, display: 'grid', gap: 16, gridTemplateColumns: '1fr 1fr' }}>
      <div>
        <img src={recipe.image_url} alt={recipe.title} style={{ width: '100%', borderRadius: 8 }} />
      </div>
      <div>
        <h1>{recipe.title}</h1>
        <p>{recipe.description}</p>
        <div style={{ fontSize: 14, opacity: 0.8 }}>
          {recipe.cuisine} · {recipe.dietary} · {recipe.cooking_time} min
        </div>
        <div style={{ marginTop: 12 }}>
          <button className="theme-toggle" onClick={() => add(recipe.id, '')}>Save Recipe</button>
          <button
            className="theme-toggle"
            style={{ marginLeft: 8 }}
            onClick={() => navigate('/shopping-lists')}
          >
            Add Ingredients to Shopping List
          </button>
        </div>
        <h3 style={{ marginTop: 16 }}>Instructions</h3>
        <p style={{ whiteSpace: 'pre-wrap' }}>{recipe.instructions}</p>
        {recipe.nutrition && (
          <div style={{ marginTop: 12, fontSize: 14 }}>
            <strong>Nutrition:</strong> {recipe.nutrition.calories} kcal · P: {recipe.nutrition.protein}g · C: {recipe.nutrition.carbs}g · F: {recipe.nutrition.fat}g
          </div>
        )}
      </div>
    </div>
  );
}

// Saved page with notes
function SavedPage() {
  const { saved, add, remove } = useSavedStore();
  const { recipes } = useRecipesStore();
  const flags = getFeatureFlags();

  const getRecipe = (id) => recipes.find(r => r.id === id);

  return (
    <div className="container" style={{ padding: 16 }}>
      <h1>Saved</h1>
      {saved.length === 0 && <p>No saved recipes yet.</p>}
      <div style={{ display: 'grid', gap: 12 }}>
        {saved.map(s => {
          const rec = getRecipe(s.recipeId);
          if (!rec) return null;
          return (
            <div key={s.recipeId} style={{ border: '1px solid var(--border-color)', borderRadius: 8, padding: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to={`/recipes/${rec.id}`}>{rec.title}</Link>
                <div>
                  <button className="theme-toggle" onClick={() => remove(rec.id)}>Remove</button>
                </div>
              </div>
              {flags.enableNotes && (
                <div style={{ marginTop: 8 }}>
                  <label htmlFor={`note-${rec.id}`} style={{ display: 'block', fontSize: 12, opacity: 0.8 }}>Note</label>
                  <textarea
                    id={`note-${rec.id}`}
                    value={s.note}
                    onChange={(e) => add(rec.id, e.target.value)}
                    rows={2}
                    style={{ width: '100%' }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Shopping lists page with inline CRUD
function ShoppingListsPage() {
  const { lists, upsert, remove, toggleItem } = useShoppingListStore();
  const [title, setTitle] = useState('');

  const createList = () => {
    if (!title.trim()) return;
    upsert({ id: undefined, title, items: [] });
    setTitle('');
  };

  const addItem = (list) => {
    const name = window.prompt('Item name');
    if (!name) return;
    const quantity = window.prompt('Quantity (e.g., 2)');
    const unit = window.prompt('Unit (e.g., pcs, g, ml)');
    const newItem = {
      id: Date.now(),
      ingredient_id: null,
      quantity: quantity || '',
      unit: unit || '',
      category: 'General',
      is_purchased: false,
      name,
    };
    upsert({ ...list, items: [...(list.items || []), newItem] });
  };

  const removeItem = (list, item) => {
    const nextItems = (list.items || []).filter(it => it.id !== item.id);
    upsert({ ...list, items: nextItems });
  };

  return (
    <div className="container" style={{ padding: 16 }}>
      <h1>Shopping Lists</h1>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input placeholder="New list title" value={title} onChange={e => setTitle(e.target.value)} />
        <button className="theme-toggle" onClick={createList}>Create</button>
      </div>
      {lists.length === 0 && <p>No shopping lists yet.</p>}
      <div style={{ display: 'grid', gap: 12 }}>
        {lists.map(l => (
          <div key={l.id} style={{ border: '1px solid var(--border-color)', borderRadius: 8, padding: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <strong>{l.title}</strong>
              <div>
                <button className="theme-toggle" onClick={() => addItem(l)}>Add Item</button>
                <button className="theme-toggle" style={{ marginLeft: 8 }} onClick={() => remove(l.id)}>Delete</button>
              </div>
            </div>
            <ul>
              {(l.items || []).map(it => (
                <li key={it.id} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <input
                    type="checkbox"
                    checked={!!it.is_purchased}
                    onChange={() => toggleItem(l.id, it.id)}
                    aria-label="Toggle purchased"
                  />
                  <span style={{ textDecoration: it.is_purchased ? 'line-through' : 'none' }}>
                    {it.name || 'Item'} {it.quantity ? ` - ${it.quantity}${it.unit || ''}` : ''}
                  </span>
                  <button className="theme-toggle" style={{ marginLeft: 'auto' }} onClick={() => removeItem(l, it)}>
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

// Meal plans page with week view
function MealPlansPage() {
  const { entriesByDay, upsert, remove } = useMealPlanStore();
  const [week, setWeek] = useState(getWeekDays());
  const [allRecipes, setAllRecipes] = useState([]);

  useEffect(() => {
    fetchRecipes().then(setAllRecipes);
  }, []);

  const scheduleRecipe = (date) => {
    const id = window.prompt('Recipe ID to schedule (see /recipes for IDs)');
    if (!id) return;
    const time = window.prompt('Time (HH:mm)', '18:00') || '18:00';
    upsert({ id: undefined, date, recipeId: Number(id), time });
  };

  const unschedule = (date, entryId) => {
    remove(entryId, date);
  };

  return (
    <div className="container" style={{ padding: 16 }}>
      <h1>Meal Plans</h1>
      <div style={{ marginBottom: 12 }}>
        <button className="theme-toggle" onClick={() => setWeek(getWeekDays())}>This Week</button>
      </div>
      <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(7, 1fr)' }}>
        {week.map(day => (
          <div key={day} style={{ border: '1px solid var(--border-color)', borderRadius: 8, padding: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong>{day}</strong>
              <button className="theme-toggle" onClick={() => scheduleRecipe(day)}>+ Add</button>
            </div>
            <ul>
              {(entriesByDay[day] || []).map(e => {
                const rec = allRecipes.find(r => r.id === e.recipeId);
                return (
                  <li key={e.id} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span>{e.time}</span>
                    <Link to={rec ? `/recipes/${rec.id}` : '#'}>{rec ? rec.title : `Recipe ${e.recipeId}`}</Link>
                    <button className="theme-toggle" style={{ marginLeft: 'auto' }} onClick={() => unschedule(day, e.id)}>
                      Remove
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

// Settings page with reset data and feature flags view
function SettingsPage() {
  const { profile, update, reset } = useUserStore();

  const resetAll = () => {
    if (!window.confirm('Reset all local data?')) return;
    const keys = Object.keys(localStorage).filter(k => k.startsWith('recipepro:'));
    keys.forEach(k => localStorage.removeItem(k));
    window.location.reload();
  };

  return (
    <div className="container" style={{ padding: 16 }}>
      <h1>Settings</h1>
      <section>
        <h2>Profile</h2>
        <div style={{ display: 'grid', gap: 8, maxWidth: 420 }}>
          <input value={profile.name} onChange={e => update({ name: e.target.value })} placeholder="Name" />
          <input value={profile.email} onChange={e => update({ email: e.target.value })} placeholder="Email" />
          <button className="theme-toggle" onClick={() => reset()}>Reset Profile</button>
        </div>
      </section>

      <section style={{ marginTop: 16 }}>
        <h2>Data</h2>
        <button className="theme-toggle" onClick={resetAll}>Reset All Local Data</button>
      </section>

      <section style={{ marginTop: 16 }}>
        <h2>Feature Flags</h2>
        <pre style={{ whiteSpace: 'pre-wrap' }}>{JSON.stringify(getFeatureFlags(), null, 2)}</pre>
      </section>
    </div>
  );
}

// Root App with providers and routes
// PUBLIC_INTERFACE
function App() {
  /** Root application component with client-side routing and providers. */
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => (t === 'light' ? 'dark' : 'light'));

  return (
    <BrowserRouter>
      <UserProvider>
        <RecipesProvider>
          <SavedProvider>
            <ShoppingListProvider>
              <MealPlanProvider>
                <ErrorBoundary>
                  <div className="App">
                    <Navbar />
                    <div style={{ position: 'fixed', top: 12, right: 12, zIndex: 10 }}>
                      <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
                        {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
                      </button>
                    </div>
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/recipes" element={<RecipesPage />} />
                      <Route path="/recipes/:id" element={<RecipeDetailPage />} />
                      <Route path="/saved" element={<SavedPage />} />
                      <Route path="/shopping-lists" element={<ShoppingListsPage />} />
                      <Route path="/meal-plans" element={<MealPlansPage />} />
                      <Route path="/settings" element={<SettingsPage />} />
                      <Route path="*" element={<div className="container" style={{ padding: 16 }}>Not Found</div>} />
                    </Routes>
                  </div>
                </ErrorBoundary>
              </MealPlanProvider>
            </ShoppingListProvider>
          </SavedProvider>
        </RecipesProvider>
      </UserProvider>
    </BrowserRouter>
  );
}

export default App;
