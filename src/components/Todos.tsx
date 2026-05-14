import { useDispatch } from "react-redux";
import type { AppDispatch, RootState } from "../state/store";
import { Box, Checkbox, ListItem, ListItemText, Stack, TextField } from "@mui/material";
import { isEditable, markTaskToggle, saveTask } from "../state/slices/taskStore";

const Todos = ({ todos }: { todos: RootState }) => {
  const dispatch = useDispatch<AppDispatch>();

  return (
    <Stack direction="column" spacing={2}>
      {todos.map((todo, index) => (
        <Box key={index} sx={{ display: "flex", alignItems: "center", width: "100%" }}>
          <Checkbox aria-label={todo.title} checked={todo.completed} onChange={() => dispatch(markTaskToggle({ id: todo.id }))} />
          {todo.editable ? (
            <TextField key={index} label="Todo" value={todo.title} onKeyDown={(e) => {
              if (e.key === "Enter")
                dispatch(isEditable({ id: todo.id, editable: false }))
            }} fullWidth onChange={(e) => dispatch(saveTask({ id: todo.id, title: e.target.value }))} />
          ) : (
            <ListItem key={index} onDoubleClick={() => dispatch(isEditable({ id: todo.id, editable: !todo.editable }))}>
              <ListItemText 
                primary={todo.title} 
                sx={{ 
                  textDecoration: todo.completed ? "line-through" : "none",
                                     whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                }} />
            </ListItem>
          )}
        </Box>
      ))}
    </Stack>
  )
}

export default Todos;