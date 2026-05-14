import { useState } from 'react'
import { Container, Snackbar, Stack, Typography } from '@mui/material'
import InputTodo from './components/InputTodo'
import Todos from './components/Todos'
import { useSelector } from 'react-redux'
import type { RootState } from './state/store'

function App() {
  const [title, setTitle] = useState("");
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const todos = useSelector((state: RootState) => state);

  return (
    <Container maxWidth="sm">
      <Typography variant="h4" align="center" gutterBottom>
        Fun with Todos: React, Redux and MUI
      </Typography>
      <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
        <InputTodo title={title} onChange={(e) => setTitle(e.target.value)} />  
      </Stack>
      <Todos todos={todos.slice().reverse()} />
      <Snackbar
        open={snackbarOpen}
        message="Todo added!"
        autoHideDuration={2000}
        onClose={() => setSnackbarOpen(false)}
      />
    </Container>  
  )
}

export default App
