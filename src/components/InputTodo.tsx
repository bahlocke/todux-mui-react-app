import { TextField } from "@mui/material";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../state/store";
import { addTask } from "../state/slices/taskStore";

interface InputTodoProps {
  title: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const InputTodo = ({ title, onChange }: InputTodoProps) => {   
  const dispatch = useDispatch<AppDispatch>();

  return (
    <TextField
      label="What needs to be done?"
      variant="outlined"
      placeholder="do this today..."
      fullWidth
      value={title}
      onChange={onChange}
      onKeyDown={(e) => {
        if (e.key === "Enter")
          dispatch(addTask({ title: title }));
      }}
    />
  );  
};

export default InputTodo;