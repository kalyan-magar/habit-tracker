import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from '../store/store';
import type { RootState } from '../store/store';
import { fetchHabits } from '../store/habit.slice';
import { LinearProgress, Paper, Typography } from '@mui/material';

const HabitStats: React.FC = () => {
    const {habits, isloading,error} = useSelector((state:RootState)=>
        state.habits
    )
    const dispatch = useDispatch<AppDispatch>();

    useEffect(()=>{ 
        dispatch(fetchHabits());
    }, [dispatch]);

    if(isloading){
        return <LinearProgress/>
    }
    if(error){
        return <Typography color='error'>Error: {error}</Typography>
    }

    const completedToday=() =>{
const today = new Date().toISOString().split('T')[0];
return habits.filter(h=> h.completedDates.includes(today)).length;

    }
       const getStreak= (habit:habit)=>{
      let streak=0;
      const  currentDate= new Date();
      while(true){
        const dateString= currentDate.toISOString().split('T')[0];
        if(habit.completedDates.includes(dateString)){
          streak++;
          currentDate.setDate(currentDate.getDate()-1);
        }else{
           break;
        }
      }
      return streak;
    }

    const longestStreak=()=>{
        return Math.max(...habits.map(h=> getStreak(h)),0);
    }

  return (
    <Paper elevation={2} sx={{padding:2, marginTop:4}}>
<Typography variant='h6'>Habit Statistics</Typography>
<Typography variant='body1'>Total Habits: {habits.length}</Typography>
<Typography variant='body1'>completed today:{completedToday()} </Typography>
<Typography variant='body1'>Logest streak : {longestStreak()}</Typography>

        </Paper>
  )
}

export default HabitStats