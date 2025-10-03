import { useState } from 'react'

import './App.css'
import {Provider} from  'react-redux'
import store from './store/store'
import { Container } from '@mui/material'
import Typegraphy from '@mui/material/Typography'
import AddHabitForm from './components/add-habit-form'
import HabitList from './components/habit-list'
import HabitStats from './components/habits-stats'

function App() {
const [name, setName] = useState('')

  return (
    <Provider store={store}>
   <Container maxWidth="md">
    <Typegraphy variant="h2" component='h1' align="center" gutterBottom>
      Habit Tracker
    </Typegraphy>
    <AddHabitForm/>
    <HabitList/>
    <HabitStats/>
   </Container>
    </Provider>
  )
}

export default App
