// A slice = one feature of your app (e.g., cart, products, auth).
// It combines state + reducers + actions for that feature in one file.
// Example: cartSlice.js manages cart state and logic.

// A reducer is a function that decides how the state changes when an action happens.
// Example: if action = addToCart, reducer updates the cart state.

// An action is like a message that tells the store what happened.
// Example: { type: "cart/addToCart", payload: { id: 1, title: "Shoe" } }.

import type { PayloadAction } from '@reduxjs/toolkit'
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit'

export interface habit{
    id:string,
    name:string,
    frequency:'daily' | 'weekly' | 'monthly',
    completedDates: string[],
    createdAt: string,
    updatedAt: string,
}

 export interface HabitState{
    habits: habit[],
    isloading?: boolean,
    error?: string,
 }
const  initialState: HabitState = {
    habits: [],
 }


 export const fetchHabits= createAsyncThunk(
    'habits/fetchHabits',
    async ()=>{
       await new Promise(resolve=> setTimeout(resolve, 1000));
   const mockHabits: habit[] = [
  {
    id: "1",
    name: "Exercise",
    frequency: "daily",
    completedDates: [
      "2025-09-01",
      "2025-09-02",
      "2025-09-03" // today
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Read",
    frequency: "weekly",
    completedDates: [
      "2025-08-25",
      "2025-09-01" // last week and this week
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

      return mockHabits;
    } 
  )

export const habitSlice = createSlice({
    name: 'habits',
    initialState,
    reducers: {

        addHabit: (state, action: PayloadAction<{ name: string, frequency: "daily" | "weekly" | "monthly" }>) => {
          const newHabit: habit = {
            id: new Date().toISOString(),
            name: action.payload.name, 
            frequency: action.payload.frequency,
            completedDates: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }
          state.habits.push(newHabit)
        },
        toggleHabit:(state,
          action:PayloadAction<{id:string, date:string}>

        )=>{
           const habit= state.habits.find(h=>h.id===action.payload.id)

           if(habit){
            const index= habit.completedDates.indexOf(action.payload.date);
            if(index>-1){
                habit.completedDates.splice(index,1)
            } 
            else{
                habit.completedDates.push(action.payload.date)
            } 
           }
        },
        removeHabit:(state, action:PayloadAction<{id:string}>)=>{
            state.habits= state.habits.filter(h=>h.id!== action.payload.id)
        } 

    },
    extraReducers:(builder)=>{
      builder.addCase(fetchHabits.pending,(state)=>{
          state.isloading= true;
      })
        .addCase(fetchHabits.rejected,(state, action)=>{
            state.isloading= false;
            state.error= action.error.message || 'Failed to fetch habits';
        })
        .addCase(fetchHabits.fulfilled,(state, action)=>{
            state.isloading= false;
            state.habits= action.payload;
        })
    }
})          
export const { addHabit, toggleHabit,removeHabit } = habitSlice.actions
export default habitSlice.reducer   
