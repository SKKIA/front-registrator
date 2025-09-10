import React, { useState } from 'react';
import { FormControl, Select, MenuItem } from '@mui/material';

const TableActions = ({ selectedRows, onAction }) => {
  const [action, setAction] = useState('');

  const handleActionChange = (event) => {
    const selectedAction = event.target.value;
    setAction(selectedAction);
    onAction(selectedAction, selectedRows);
    setAction(''); // Сброс селекта после выполнения действия
  };

  return (
    <FormControl size="small" sx={{ minWidth: 120 }}>
      <Select
        value={action}
        onChange={handleActionChange}
        displayEmpty
        inputProps={{ 'aria-label': 'Without label' }}
      >
        <MenuItem value="" disabled>
          Действия
        </MenuItem>
        <MenuItem value="delete">Удалить выбранные</MenuItem>
      </Select>
    </FormControl>
  );
};

export default TableActions;