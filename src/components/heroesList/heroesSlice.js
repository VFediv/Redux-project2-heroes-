import { createSlice, createAsyncThunk, createEntityAdapter, createSelector } from "@reduxjs/toolkit";
import {useHttp} from '../../hooks/http.hook';

const heroesAdapter = createEntityAdapter();

// const initialState = {
//     heroes: [],
//     heroesLoadingStatus: 'idle'
// }

const initialState = heroesAdapter.getInitialState( {
    heroesLoadingStatus: 'idle'
});

console.log(initialState);

export const fetchHeroes = createAsyncThunk(
    'heroes/fetchHeroes',
    ()=> {
        const {request} = useHttp();
            const data =  request("http://localhost:3001/heroes");
            return data;
    }
          
);

const heroesSlice = createSlice({
    name: 'heroes',
    initialState,
    reducers: {
        // heroesFetching: (state) => {
        //     state.heroesLoadingStatus = 'loading'
        // },
        // heroesFetched: (state, action) => {
        //     state.heroes = action.payload
        //     state.heroesLoadingStatus = 'idle'
        // },
        // heroesFetchingError: (state) => {
        //     state.heroesLoadingStatus = 'error'
        // },
        heroCreated: (state, action) => {
            // state.heroes.push(action.payload)
            heroesAdapter.addOne(state, action.payload);
        },
        heroDeleted: (state, action) => {
            // state.heroes = state.heroes.filter(item => item.id !== action.payload)
            heroesAdapter.removeOne(state, action.payload);
        }
    },
    extraReducers: (builder) => {
        builder
        .addCase(fetchHeroes.pending, (state) => {
            state.heroesLoadingStatus = 'loading';
        })
        .addCase(fetchHeroes.fulfilled, (state, action) => {
            heroesAdapter.setAll(state, action.payload);
            // state.heroes = action.payload;
            state.heroesLoadingStatus = 'idle';
        })
        .addCase(fetchHeroes.rejected, (state) => {
            state.heroesLoadingStatus = 'error';
        })
        .addDefaultCase(() => {})
    }
});

export const {actions, reducer} = heroesSlice;
export default reducer;

const { selectAll } = heroesAdapter.getSelectors(state => state.heroes);

export const filteredHeroesSelector = createSelector(
    (state) => state.filters.activeFilter,
    // (state) => state.heroes.heroes,
    selectAll,
    (filter, heroes) => {
        if (filter === 'all') {
            // console.log('render');
            return heroes;
        } else {
            return heroes.filter(item => item.element === filter);
        }
    }
);

export const {
    heroesFetching,
    heroesFetched,
    heroesFetchingError,
    heroCreated,
    heroDeleted
} = actions;


