import React from 'react';
import { Box, Pagination, PaginationItem, Typography, Select, MenuItem, FormControl } from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

const CustomPagination = ({ count, page, onPageChange, rowsPerPage, onRowsPerPageChange }) => {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 2 }}>
      <Pagination
      variant="outlined" shape="rounded" 
        count={Math.ceil(count / rowsPerPage)}
        page={page + 1}
        onChange={(event, value) => onPageChange(event, value - 1)}
        renderItem={(item) => (
          <PaginationItem
            slots={{ previous: ArrowBackIosNewIcon, next: ArrowForwardIosIcon }}
            {...item}
             sx={{
              '& .MuiSvgIcon-root': {
                color: '#B0BAC9',
              },
            }}
          />
        )}
      />


      <Box sx={{ display: 'flex', alignItems: 'center', ml: 4 }}>
        <Typography variant="body2" color="text.secondary" sx={{ mr: 1 }}>
          Устройств на странице
        </Typography>
        <FormControl  variant="outlined" size="small">
          <Select
            value={rowsPerPage}
            onChange={onRowsPerPageChange}
             sx={{
        fontSize: '0.875rem', 
        '& .MuiSelect-select': {
            padding: '8px 12px', 
        },
    }}
          >
            <MenuItem value={5}>5</MenuItem>
            <MenuItem value={10}>10</MenuItem>
            <MenuItem value={25}>25</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </Box>
  );
};

export default CustomPagination;