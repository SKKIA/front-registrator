import * as React from 'react';
import { useState, useEffect } from 'react';
import {
  Box, Typography, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Checkbox, IconButton,
  Link, createTheme, ThemeProvider, TextField, FormControl, Select, MenuItem
} from '@mui/material';
import {
  MoreHoriz as MoreHorizIcon,
  SignalCellularAlt as SignalCellularAltIcon,
  Circle as CircleIcon,
  ArrowDropDown as ArrowDropDownIcon,
  OpenInNew as OpenInNewIcon,
  UnfoldMore as UnfoldMoreIcon
} from '@mui/icons-material';
import TableActions from './TableActions';
import CustomPagination from './CustomPagination';

const allRows = [
  {
    id: 1,
    status: 'online',
    device: 'Устройство 1',
    link: '2003021230',
    address: '192.322.2.22',
    mac: 'a8:24:4a:1x:x:9:9d',
    object: 'Device',
    objectname: 'xp-234',
    sdmem: 'error 302',
    state: 6,
  },
  {
    id: 2,
    status: 'offline',
    device: 'Устройство 2',
    link: '2003123213',
    address: '192.168.2.22',
    mac: 'a8:24:4a:1x:x:9:9d',
    object: 'Насос',
    objectname: 'yrt312',
    sdmem: 'ok',
    state: 50,
  },
  {
    id: 3,
    status: 'online',
    device: 'Устройство 1',
    link: '20213123444',
    address: '192.322.2.22',
    mac: 'a8:24:4a:1x:x:9:9d',
    object: 'Насос',
    objectname: 'Mt-456',
    sdmem: 'ok',
    state: 60,
  },
  {
    id: 4,
    status: 'offline',
    device: 'Устройство 2',
    link: '2003021230',
    address: '192.168.2.22',
    mac: 'a8:24:4a:1x:x:9:9d',
    object: 'Тяговый двигатель',
    objectname: 'W24',
    sdmem: 'ok',
    state: 100,
  },
  {
    id: 5,
    status: 'online',
    device: 'Устройство 3',
    link: '2004567890',
    address: '10.0.0.1',
    mac: 'b4:1f:3a:2y:y:7:7e',
    object: 'рег',
    objectname: 'cam-201',
    sdmem: 'ok',
    state: 95,
  },
  {
    id: 6,
    status: 'online',
    device: 'Устройство 4',
    link: '2005012345',
    address: '172.16.0.5',
    mac: 'c9:4b:7c:3z:z:8:8f',
    object: 'Датчик',
    objectname: 'sen-456',
    sdmem: 'ok',
    state: 25,
  },
  {
    id: 7,
    status: 'offline',
    device: 'Устройство 5',
    link: '2006789012',
    address: '192.168.1.10',
    mac: 'd2:8e:2d:4w:w:6:6g',
    object: 'Обьект',
    objectname: 'fan-001',
    sdmem: 'error 500',
    state: 75,
  },
  {
    id: 8,
    status: 'online',
    device: 'Устройство 6',
    link: '2007024680',
    address: '10.10.10.10',
    mac: 'e5:3f:6a:5v:v:1:1h',
    object: 'Новый насос',
    objectname: 'light-123',
    sdmem: 'ok',
    state: 88,
  },
  {
    id: 9,
    status: 'offline',
    device: 'Устройство 7',
    link: '2008135791',
    address: '172.20.20.20',
    mac: 'f8:9c:9f:6u:u:4:4i',
    object: 'Электродвигатель',
    objectname: 'motor-1',
    sdmem: 'error 404',
    state: 15,
  },
  {
    id: 10,
    status: 'online',
    device: 'Устройство 8',
    link: '2009246802',
    address: '192.168.1.20',
    mac: 'a1:2a:3a:7t:t:5:5j',
    object: 'Device',
    objectname: 'ax-789',
    sdmem: 'ok',
    state: 5,
  },
  {
    id: 11,
    status: 'online',
    device: 'Устройство 9',
    link: '2010357913',
    address: '10.50.50.50',
    mac: 'b3:4b:5b:8r:r:6:6k',
    object: 'Насос',
    objectname: 'pump-321',
    sdmem: 'ok',
    state: 55,
  },
  {
    id: 12,
    status: 'offline',
    device: 'Устройство 10',
    link: '2011468024',
    address: '172.30.30.30',
    mac: 'c5:6c:7c:9s:s:7:7l',
    object: 'рег',
    objectname: 'cam-301',
    sdmem: 'ok',
    state: 70,
  },
  {
    id: 13,
    status: 'online',
    device: 'Устройство 11',
    link: '2012579135',
    address: '192.168.0.1',
    mac: 'd7:8d:9d:1p:p:8:8m',
    object: 'Датчик',
    objectname: 'sen-100',
    sdmem: 'error 302',
    state: 90,
  },
  {
    id: 14,
    status: 'online',
    device: 'Устройство 12',
    link: '2013680246',
    address: '10.100.100.100',
    mac: 'e9:a1:b2:2q:q:9:9n',
    object: 'Обьект',
    objectname: 'fan-2',
    sdmem: 'ok',
    state: 30,
  },
  {
    id: 15,
    status: 'offline',
    device: 'Устройство 13',
    link: '2014791357',
    address: '172.40.40.40',
    mac: 'f1:b3:c4:3f:f:1:1o',
    object: 'Новый насос',
    objectname: 'light-456',
    sdmem: 'ok',
    state: 40,
  },
];

const CustomCircleIcon = ({ color }) => (
  <Box
    sx={{
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 20.8,
      height: 20.8,
    }}
  >
    <CircleIcon sx={{ color: color, fontSize: '1.3rem', zIndex: 2 }} />
    <Box
      sx={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '125%',
        height: '125%',
        borderRadius: '50%',
        backgroundColor: color,
        opacity: 0.22,
        zIndex: 1,
      }}
    />
  </Box>
);

const SignalStrengthIcon = () => (
  <SignalCellularAltIcon sx={{ color: 'primary.main', fontSize: '1.2rem', verticalAlign: 'middle' }} />
);

const PriorityTag = ({ state }) => {
  const statusText = state > 80 ? 'Отлично' : state < 30 ? 'Плохо' : 'Средне';
  const textColor = state > 80 ? '#4caf50' : state < 30 ? '#f44336' : '#ff9800';

  return (
    <Stack direction="row" alignItems="center" spacing={1}>
      <Box
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '50%',
          width: 38,
          height: 38,
          border: '1px solid',
          borderColor: '#C9CFDA',
          position: 'relative',
        }}
      >
        <Typography variant="body2" sx={{ fontSize: '15px' }}>
          {state}%
        </Typography>
      </Box>
      <Typography variant="body2" sx={{ fontSize: '16px', ml: 1, color: textColor }}>
        {statusText}
      </Typography>
    </Stack>
  );
};

const theme = createTheme({
  typography: {
    fontFamily: "'Open Sans', sans-serif",
  },
});

const TableHeaderCellWithSearch = ({ label, onSearch, onSort, sortDirection, sortActive }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSearchChange = (event) => {
    const value = event.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  const getSortIcon = () => {
    if (sortActive) {
      return sortDirection === 'asc' ? <ArrowDropDownIcon /> : <ArrowDropDownIcon sx={{ transform: 'rotate(180deg)' }} />;
    }
    return <UnfoldMoreIcon />;
  };

  return (
    <TableCell sx={{ borderBottom: '2px solid #ABB5C6ff' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, cursor: 'pointer' }} onClick={onSort}>
        <Typography variant="subtitle2" sx={{ fontWeight: '600', color: '#000000', fontSize: '1rem' }}>
          {label}
        </Typography>
        <IconButton size="small" sx={{ ml: 0.5, color: sortActive ? 'primary.main' : 'text.disabled' }}>
          {getSortIcon()}
        </IconButton>
      </Box>
      <TextField
        variant="standard"
        size="small"
        placeholder="Поиск"
        value={searchTerm}
        onChange={handleSearchChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        InputProps={{
          disableUnderline: !isFocused && searchTerm === '',
          sx: {
            fontSize: '0.9rem',
            '&::after': {
              borderColor: 'primary.main',
            },
          },
        }}
      />
    </TableCell>
  );
};

const TableHeaderCellWithSelect = ({ label, value, onChange, onSort, sortDirection, sortActive, options, placeholder }) => {
  const getSortIcon = () => {
    if (sortActive) {
      return sortDirection === 'asc' ? <ArrowDropDownIcon /> : <ArrowDropDownIcon sx={{ transform: 'rotate(180deg)' }} />;
    }
    return <UnfoldMoreIcon />;
  };
  return (
    <TableCell sx={{ borderBottom: '2px solid #ABB5C6ff' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, cursor: 'pointer' }} onClick={onSort}>
        <Typography variant="subtitle2" sx={{ fontWeight: '600', color: '#000000', fontSize: '1rem' }}>
          {label}
        </Typography>
        <IconButton size="small" sx={{ ml: 0.5, color: sortActive ? 'primary.main' : 'text.disabled' }}>
          {getSortIcon()}
        </IconButton>
      </Box>
      <FormControl variant="standard" fullWidth sx={{ mt: 0, mb: 0 }}>
        <Select
          value={value}
          onChange={onChange}
          disableUnderline
          displayEmpty
          sx={{
            color: '#b3b3b3',
            fontSize: '0.9rem',

            '& .MuiSelect-icon': {
              color: '#C9CFDA',
            },
          }}
        >

          <MenuItem value="">
            {placeholder}
          </MenuItem>
          {options.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </TableCell>
  );
};



export default function CustomTable() {
  const [selectedRows, setSelectedRows] = useState([]);
  const [filteredRows, setFilteredRows] = useState(allRows);
  const [searchQueries, setSearchQueries] = useState({
    device: '',
    address: '',
    mac: '',
    object: '',
  });

  const [filterStatus, setFilterStatus] = useState('');
  const [filterPriority, setFilterPriority] = useState('');

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleDelete = () => {
    const newRows = filteredRows.filter(row => !selectedRows.includes(row.id));
    setFilteredRows(newRows);
    setSelectedRows([]);
  };
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: 'asc',
  });
  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelecteds = filteredRows.map((n) => n.id);
      setSelectedRows(newSelecteds);
      return;
    }
    setSelectedRows([]);
  };

  const handleRowClick = (event, id) => {
    const selectedIndex = selectedRows.indexOf(id);
    let newSelected = [];

    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selectedRows, id);
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selectedRows.slice(1));
    } else if (selectedIndex === selectedRows.length - 1) {
      newSelected = newSelected.concat(selectedRows.slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(
        selectedRows.slice(0, selectedIndex),
        selectedRows.slice(selectedIndex + 1),
      );
    }

    setSelectedRows(newSelected);
  };
  const handleSearchChange = (field) => (searchTerm) => {
    setSearchQueries(prevQueries => ({
      ...prevQueries,
      [field]: searchTerm
    }));
  };

  const handleStatusChange = (event) => {
    setFilterStatus(event.target.value);
  };

  const handlePriorityChange = (event) => {
    setFilterPriority(event.target.value);
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getPriorityStatus = (state) => {
    if (state > 80) return 'Отлично';
    if (state < 30) return 'Плохо';
    return 'Средне';
  };

  useEffect(() => {
    setPage(0);
    let sortedData = [...allRows];

    // Фильтрация по поисковым запросам
    sortedData = sortedData.filter(row => {
      let isMatch = true;
      for (const field in searchQueries) {
        if (searchQueries[field]) {
          const rowValue = row[field]?.toString().toLowerCase() || '';
          if (!rowValue.includes(searchQueries[field].toLowerCase())) {
            isMatch = false;
            break;
          }
        }
      }
      return isMatch;
    });

    if (filterStatus) {
      sortedData = sortedData.filter(row => row.status === filterStatus);
    }

    if (filterPriority) {
      sortedData = sortedData.filter(row => getPriorityStatus(row.state) === filterPriority);
    }

    if (sortConfig.key !== null) {
      sortedData.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (typeof aValue === 'number' && typeof bValue === 'number') {
          return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
        }

        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    setFilteredRows(sortedData);
  }, [searchQueries, filterStatus, filterPriority, sortConfig]);

  const statusOptions = [
    { value: 'online', label: 'В сети' },
    { value: 'offline', label: 'Не в сети' },
  ];

  const priorityOptions = [
    { value: 'Отлично', label: 'Отлично' },
    { value: 'Средне', label: 'Средне' },
    { value: 'Плохо', label: 'Плохо' },
  ];
  const isItemSelected = (id) => selectedRows.indexOf(id) !== -1;

  return (
    <ThemeProvider theme={theme}>
      <TableContainer
        component={Paper}
        sx={{
          boxShadow: 'none',
          fontFamily: "'Open Sans', sans-serif"
        }}
      >
        <Box sx={{ mb: 2, display: 'flex', justifyContent: 'flex-start' }}>
          <TableActions
            selectedRows={selectedRows}
            onAction={(action) => {
              if (action === 'delete') {
                handleDelete();
              }
            }}
          />
        </Box>
        <Table stickyHeader aria-label="device table">
          <TableHead>
            <TableRow>
              <TableCell
                padding="checkbox"
                sx={{ borderBottom: '2px solid #ABB5C6ff' }}
              >
                <Checkbox
                  indeterminate={selectedRows.length > 0 && selectedRows.length < filteredRows.length}
                  checked={filteredRows.length > 0 && selectedRows.length === filteredRows.length}
                  onChange={handleSelectAllClick}
                />
              </TableCell>
              <TableHeaderCellWithSearch
                label="Клиент"
                onSearch={handleSearchChange('device')}
                onSort={() => handleSort('device')}
                sortActive={sortConfig.key === 'device'}
                sortDirection={sortConfig.direction}
              />
              <TableHeaderCellWithSearch
                label="Адрес"
                onSearch={handleSearchChange('address')}
                onSort={() => handleSort('address')}
                sortActive={sortConfig.key === 'address'}
                sortDirection={sortConfig.direction}
              />
              <TableHeaderCellWithSearch
                label="Объект"
                onSearch={handleSearchChange('object')}
                onSort={() => handleSort('object')}
                sortActive={sortConfig.key === 'object'}
                sortDirection={sortConfig.direction}
              />
              <TableHeaderCellWithSelect
                label="Подключение"
                value={filterStatus}
                onChange={handleStatusChange}
                onSort={() => handleSort('status')}
                sortActive={sortConfig.key === 'status'}
                sortDirection={sortConfig.direction}
                options={statusOptions}
                placeholder="Все"
              />
              <TableHeaderCellWithSelect
                label="Состояние"
                value={filterPriority}
                onChange={handlePriorityChange}
                onSort={() => handleSort('state')}
                sortActive={sortConfig.key === 'state'}
                sortDirection={sortConfig.direction}
                options={priorityOptions}
                placeholder="Все"
              />
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredRows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => {
              const isRowSelected = isItemSelected(row.id);
              return (

                <TableRow key={row.id}>
                  <TableCell padding="checkbox">
                    <Checkbox checked={isRowSelected}
                      onChange={(event) => handleRowClick(event, row.id)}
                    />
                  </TableCell>
                  <TableCell component="th" scope="row">
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <CustomCircleIcon color={row.status === 'online' ? '#8BFF81' : '#FF5C5C'} />
                          <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                            {row.device}
                          </Typography>
                          <IconButton size="small" sx={{ ml: 0.5 }}>
                            <MoreHorizIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                          </IconButton>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                          <Typography variant="body2" sx={{ color: '#ABB5C6', mr: 1 }}>
                            ID:
                          </Typography>
                          <Link href="#" underline="hover" variant="body2" sx={{ color: '#5379F8' }}>
                            {row.link}
                          </Link>
                          <OpenInNewIcon sx={{ fontSize: '1.2rem', color: '#ABB5C6', ml: 0.5 }} />
                        </Box>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body1">{row.address}</Typography>
                    <Typography variant="body2" sx={{ color: '#ABB5C6' }}>
                      {row.mac}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body1">{row.object}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                      <Typography variant="body2" sx={{ color: '#ABB5C6' }}>
                        {row.objectname}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Typography variant="body1" sx={{ mr: 1 }}>
                        {row.status === 'online' ? 'В сети' : 'Не в сети'}
                      </Typography>
                      <SignalStrengthIcon />
                    </Box>
                    <Typography variant="body2" sx={{ color: '#ABB5C6' }}>
                      Sd mem: {row.sdmem}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <PriorityTag state={row.state} />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      <CustomPagination

        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={filteredRows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        labelRowsPerPage="Устройств на странице"
        labelDisplayedRows={({ from, to, count }) =>
          `${from}-${to} из ${count !== -1 ? count : `более ${to}`}`
        }
      />
    </ThemeProvider>
  );
}