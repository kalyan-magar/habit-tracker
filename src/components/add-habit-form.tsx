import React, { useState } from 'react'
import { Box, Button, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import TextField from '@mui/material/TextField';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../store/store';
import { addHabit } from '../store/habit.slice';

const AddHabitForm: React.FC = () => {
    const [name, setName] = useState<string>('');
    const [frequency, setFrequency] = useState<'daily' | 'weekly' | 'monthly'>('daily');
    const dispatch= useDispatch<AppDispatch>()

    const   handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
       if(name.trim()){
        dispatch(
            addHabit( {name, frequency})
        )
       }
        setName('');
        setFrequency('daily');
    }

    return (
        <form onSubmit={handleSubmit}>
            <Box
                sx={
                    {
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2,
                        marginBottom: 2,

                    }
                }
            >
                <TextField
                    label="Habit Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    palceholder="e.g., Exercise, Read, Meditate"
                    fullWidth />
                <FormControl fullWidth>
                    <InputLabel id="frequency-label">Frequency</InputLabel>
                    <Select value={frequency} labelId="frequency-label" label="Frequency" onChange={(e) => setFrequency(e.target.value as 'daily' | 'weekly' | 'monthly')}>
                        <MenuItem value="daily">Daily</MenuItem>
                        <MenuItem value="weekly">Weekly</MenuItem>
                        <MenuItem value="monthly">Monthly</MenuItem>
                    </Select>

                </FormControl>
                <Button type='submit' variant='contained' color='primary'>
                    Add Habit
                </Button>
            </Box>
        </form>
    )
}

export default AddHabitForm;