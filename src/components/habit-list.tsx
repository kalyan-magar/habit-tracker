
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { type AppDispatch, type RootState } from '../store/store'
import { Box, Button, Grid, LinearProgress, Paper, Typography } from '@mui/material'
import { Check, CheckCircle, Delete } from '@mui/icons-material'
import { removeHabit, toggleHabit, type habit } from '../store/habit.slice'


const HabitList:React.FC = () => {


    const {habits} = useSelector((state:RootState)=>
        state.habits
    )
    const  dispatch = useDispatch<AppDispatch>();
    const today = new Date().toISOString().split('T')[0];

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

  return (
   <Box sx={{display:'flex', flexDirection:'column', gap:2,mt:4}}>
   
    {
        habits?.map((habit)=>{
            return (<Paper key={habit.id} sx={{padding:2}}>
                 <Grid container alignItems='center'>
        <Grid xs={12} sm={6}>
            <Typography variant='h6' sx={{textTransform:'capitalize'}}>{habit.name}</Typography>
            <Typography variant='body2' color='text.secondary' sx={{textTransform:'capitalize'}}>{habit.frequency} </Typography>
        </Grid>
        <Grid xs={12} sm={6}>
            <Box sx={{display:'flex',  justifyContent:'flex-end', gap:1}}>
                <Button variant='outlined'
                color={
                  habit.completedDates.includes(today)?
                  'success':'primary' 
                 
                }
                 startIcon={<CheckCircle/>}
                 onClick={() => dispatch(toggleHabit({ id: habit.id, date: today }))}

                 
                 >{ habit.completedDates.includes(today)?"Complted":"Mark Complete"}</Button>
                   <Button variant='outlined'
                color={
                  habit.completedDates.includes(today)?
                  'success':'primary' 
                 
                }
                 startIcon={<Delete/>}
                 onClick={()=>{ dispatch(removeHabit({id:habit.id}))}}>Remove</Button>

                </Box>

        </Grid>
        <Box sx={{mt:2, ml:1}}>
            <Typography variant='body2' color='text.secondary'>Current Streak: {getStreak(habit)} days</Typography>
        </Box>
        <LinearProgress
        variant='determinate' 
        value={(getStreak(habit) / 30) * 100}
        sx={{width:'100%', height:10, borderRadius:5, mt:1}}>

        </LinearProgress>


    </Grid>
            </Paper>)
        })
    }

   </Box>
  )
}

export default HabitList