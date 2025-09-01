import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Dish {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  price: number;
  image: string;
  category: string;
  cuisine: string;
  ageGroups: string[];
  chefId: string;
  chefName: string;
  rating: number;
  reviews: number;
  preparationTime: number;
  ingredients: string[];
  allergens: string[];
  isVegetarian: boolean;
  isVegan: boolean;
  isGlutenFree: boolean;
  available: boolean;
}

interface DishState {
  dishes: Dish[];
  filteredDishes: Dish[];
  loading: boolean;
  selectedCuisine: string | null;
  selectedCategory: string | null;
  ageFilter: string | null;
  priceRange: [number, number];
  searchQuery: string;
  favorites: string[];
}

const initialState: DishState = {
  dishes: [],
  filteredDishes: [],
  loading: false,
  selectedCuisine: null,
  selectedCategory: null,
  ageFilter: null,
  priceRange: [0, 1000],
  searchQuery: '',
  favorites: [],
};

const dishSlice = createSlice({
  name: 'dishes',
  initialState,
  reducers: {
    setDishes: (state, action: PayloadAction<Dish[]>) => {
      state.dishes = action.payload;
      state.filteredDishes = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setCuisineFilter: (state, action: PayloadAction<string | null>) => {
      state.selectedCuisine = action.payload;
    },
    setCategoryFilter: (state, action: PayloadAction<string | null>) => {
      state.selectedCategory = action.payload;
    },
    setAgeFilter: (state, action: PayloadAction<string | null>) => {
      state.ageFilter = action.payload;
    },
    setPriceRange: (state, action: PayloadAction<[number, number]>) => {
      state.priceRange = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    addToFavorites: (state, action: PayloadAction<string>) => {
      if (!state.favorites.includes(action.payload)) {
        state.favorites.push(action.payload);
      }
    },
    removeFromFavorites: (state, action: PayloadAction<string>) => {
      state.favorites = state.favorites.filter(id => id !== action.payload);
    },
    applyFilters: (state) => {
      let filtered = state.dishes;

      if (state.selectedCuisine) {
        filtered = filtered.filter(dish => dish.cuisine === state.selectedCuisine);
      }

      if (state.selectedCategory) {
        filtered = filtered.filter(dish => dish.category === state.selectedCategory);
      }

      if (state.ageFilter) {
        filtered = filtered.filter(dish => dish.ageGroups.includes(state.ageFilter!));
      }

      if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase();
        filtered = filtered.filter(dish => 
          dish.name.toLowerCase().includes(query) ||
          dish.nameAr.includes(query) ||
          dish.description.toLowerCase().includes(query) ||
          dish.chefName.toLowerCase().includes(query)
        );
      }

      filtered = filtered.filter(dish => 
        dish.price >= state.priceRange[0] && dish.price <= state.priceRange[1]
      );

      state.filteredDishes = filtered;
    },
  },
});

export const {
  setDishes,
  setLoading,
  setCuisineFilter,
  setCategoryFilter,
  setAgeFilter,
  setPriceRange,
  setSearchQuery,
  addToFavorites,
  removeFromFavorites,
  applyFilters,
} = dishSlice.actions;

export default dishSlice.reducer;