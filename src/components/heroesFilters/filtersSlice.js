import { createSlice, createAsyncThunk, createEntityAdapter } from "@reduxjs/toolkit";
import {useHttp} from '../../hooks/http.hook';

const filtersAdapter = createEntityAdapter();

// const initialState = {
//     filters: [],
//     filtersLoadingStatus: 'idle',
//     activeFilter: 'all'
// }

const initialState = filtersAdapter.getInitialState( {
    filtersLoadingStatus: 'idle',
    activeFilter: 'all'
});

export const fetchFilters = createAsyncThunk(
    'filters/fetchFilters',
    ()=> {
        const {request} = useHttp();
            const data =  request("http://localhost:3001/filters");
            return data;
    }          
);

const filtersSlice = createSlice({
    name: 'filters',
    initialState,
    reducers: {
        // filtersFetching: (state) => {
        //     state.filtersLoadingStatus = 'loading'
        // },
        // filtersFetched: (state, action) => {
        //     state.filters = action.payload
        //     state.filtersLoadingStatus = 'idle'
        // },
        // filtersFetchingError: (state) => {
        //     state.filtersLoadingStatus = 'error'
        // },
        activeFilterChanged: (state, action) => {
            state.activeFilter = action.payload
        }
    },
    extraReducers: (builder) => {
        builder
        .addCase(fetchFilters.pending, (state) => {
            state.filtersLoadingStatus = 'loading';
        })
        .addCase(fetchFilters.fulfilled, (state, action) => {
            // state.filters = action.payload;
            filtersAdapter.setAll(state, action.payload);
            state.filtersLoadingStatus = 'idle';
        })
        .addCase(fetchFilters.rejected, (state) => {
            state.filtersLoadingStatus = 'error';
        })
        .addDefaultCase(() => {})
    }
});

export const {actions, reducer} = filtersSlice;
export default reducer;

export const {selectAll} = filtersAdapter.getSelectors(state => state.filters);

export const {
    filtersFetching,
    filtersFetched,
    filtersFetchingError,
    activeFilterChanged
} = actions;