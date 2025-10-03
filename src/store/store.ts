import { configureStore } from '@reduxjs/toolkit'
import habitReducer from './habit.slice'



// Action = what happened (e.g., "ADD_TO_CART")
// Reducer = how state changes
// Slice = group of state + actions + reducers for one feature
// Store = big container holding all slices
const store= configureStore({
// --- Store ---  
// The store is the central place that holds the entire app’s state.
// Example: store.js combines all slices (auth, cart, products, etc.).
// app can have multiple reducers, depends on the use case
    reducer: {
        habits: habitReducer,
    },
    // middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
    // devTools: process.env.NODE_ENV !== 'production',
    // preloadedState: {},
    // enhancers: [],

})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export default store