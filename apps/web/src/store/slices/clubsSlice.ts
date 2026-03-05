import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Club {
  id: string;
  name: string;
  description: string;
  image: string;
  meetingTime?: string;
  meetingLocation?: string;
  category: string;
  memberCount: number;
}

interface ClubsState {
  clubs: Club[];
  selectedClub: Club | null;
  searchQuery: string;
  selectedCategory: string | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: ClubsState = {
  clubs: [],
  selectedClub: null,
  searchQuery: '',
  selectedCategory: null,
  isLoading: false,
  error: null,
};

const clubsSlice = createSlice({
  name: 'clubs',
  initialState,
  reducers: {
    setClubs: (state, action: PayloadAction<Club[]>) => {
      state.clubs = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    setSelectedClub: (state, action: PayloadAction<Club | null>) => {
      state.selectedClub = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setSelectedCategory: (state, action: PayloadAction<string | null>) => {
      state.selectedCategory = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    addClub: (state, action: PayloadAction<Club>) => {
      state.clubs.push(action.payload);
    },
    updateClub: (state, action: PayloadAction<Club>) => {
      const index = state.clubs.findIndex((c) => c.id === action.payload.id);
      if (index !== -1) {
        state.clubs[index] = action.payload;
      }
      if (state.selectedClub?.id === action.payload.id) {
        state.selectedClub = action.payload;
      }
    },
    removeClub: (state, action: PayloadAction<string>) => {
      state.clubs = state.clubs.filter((c) => c.id !== action.payload);
      if (state.selectedClub?.id === action.payload) {
        state.selectedClub = null;
      }
    },
  },
});

export const {
  setClubs,
  setSelectedClub,
  setSearchQuery,
  setSelectedCategory,
  setLoading,
  setError,
  addClub,
  updateClub,
  removeClub,
} = clubsSlice.actions;

export default clubsSlice.reducer;
