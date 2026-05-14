import { Button } from "@mui/material";
import { memo } from "react";

interface AddButtonProps {
  onClick: () => void;
};

const AddButton = ({ onClick }: AddButtonProps) => {
  return (
    <Button variant="contained" color="primary" onClick={onClick}>
      Add Task
    </Button>
  );  
};

export default memo(AddButton);