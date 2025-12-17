import React, { useState, useEffect } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Box, Typography, Checkbox, TextField, IconButton,
  Link, Button, Select, MenuItem, FormControl, Radio, RadioGroup, FormControlLabel, InputLabel, OutlinedInput, ListItemText, Accordion, AccordionSummary, AccordionDetails,
  SelectChangeEvent, RadioGroupProps, TextFieldProps,
} from '@mui/material';
import {
  ArrowDropDown as ArrowDropDownIcon, UnfoldMore as UnfoldMoreIcon, ArrowBackIosNew as ArrowBackIosNewIcon, ArrowForwardIos as ArrowForwardIosIcon, OpenInNew as OpenInNewIcon,
  MoreHoriz as MoreHorizIcon, GetApp as GetAppIcon, FileUpload as FileUploadIcon, FilterList as FilterListIcon, RouterOutlined as RouterOutlinedIcon, ExpandMore as ExpandMoreIcon,
} from '@mui/icons-material';

// --- ИНТЕРФЕЙСЫ И ТИПЫ ДАННЫХ ---

interface Parameter {
  name: string;
  int: number;
  amp: number;
  state: number;
}

interface RowData {
  id: number;
  registrator: string;
  link: string;
  parameters: Parameter[];
}

type SortKey = 'registrator' | 'parameterName' | 'parameterAmp' | null;
type SortDirection = 'asc' | 'desc';

interface SortConfig {
  key: SortKey;
  direction: SortDirection;
}

interface SearchQueries {
  registrator: string;
  parameterNameOrInt: string;
  valueAmpOrState: string;
}

// --- ДАННЫЕ ---

const allRows: RowData[] = [
  {
    id: 1,
    registrator: 'Reg1',
    link: '12345678',
    parameters: [
      { name: 'signalRms', int: 33, amp: 4, state: 100 },
      { name: 'peakValue', int: 55, amp: 1.2, state: 95 },
      { name: 'frequency', int: 60, amp: 2.1, state: 75 },
    ]
  },
  {
    id: 2,
    registrator: 'Reg2',
    link: '23456789',
    parameters: [
      { name: 'intervalRms', int: 1, amp: 0.5, state: 82 },
      { name: 'averagePower', int: 12, amp: 1.5, state: 30 },
      { name: 'averagePower', int: 12, amp: 5, state: 30 },
      { name: 'secondAvgPower', int: 20, amp: 3, state: 65 },
    ]
  },
];
const allParameters: string[] = [
  'signalRms',
  'peakValue',
  'frequency',
  'intervalRms',
  'averagePower',
  'secondAvgPower'
];
const allValue: string[] = [
  'Напряжение(В)',
  'Сила тока(А)',
  'Мощность(Вт)',
  'Виброускорение(м/с2)'
];

const theme = createTheme({
  typography: {
    fontFamily: "'Open Sans', sans-serif",
  },
});

// --- КОМПОНЕНТЫ ---

interface ParametersSelectProps {
  parameters: string[];
  label: string;
  initialValue?: string[];
}

export const ParametersSelect: React.FC<ParametersSelectProps> = ({ parameters, label, initialValue = [] }) => {
  const [selectedParameters, setSelectedParameters] = useState<string[]>(initialValue);

  const handleChange = (event: SelectChangeEvent<string[]>) => {
    const {
      target: { value },
    } = event;
    setSelectedParameters(
      typeof value === 'string' ? value.split(',') : value,
    );
  };

  return (
    <Box>
      <FormControl sx={{ m: 1, ml: 0, width: 250 }} size="small">
        <InputLabel id="parameters-checkbox-label">{label}</InputLabel>
        <Select<string[]>
          labelId="parameters-checkbox-label"
          multiple
          value={selectedParameters}
          onChange={handleChange}
          input={<OutlinedInput label={label} />}
          renderValue={(selected) => selected.join(', ')}
        >
          {parameters.map((param) => (
            <MenuItem key={param} value={param}>
              <Checkbox checked={selectedParameters.indexOf(param) > -1} />
              <ListItemText primary={param} />
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
};

type DisplayMode = 'value' | 'chart';

export const DisplayOptions: React.FC = () => {
  const [displayMode, setDisplayMode] = React.useState<DisplayMode>('value');

  const handleChange: RadioGroupProps['onChange'] = (event) => {
    setDisplayMode(event.target.value as DisplayMode);
  };

  return (
    <Box sx={{ mr: 2 }}>
      <Typography variant="body1" sx={{ mr: 2, color: '#000000' }}>
        Отображать:
      </Typography>
      <RadioGroup
        row
        aria-labelledby="display-mode-radio-buttons-group-label"
        name="row-radio-buttons-group"
        value={displayMode}
        onChange={handleChange}
      >
        <FormControlLabel
          value="value"
          control={<Radio size="small" sx={{
            color: '#A0A3BD',
            '&.Mui-checked': {
              color: '#5379F8',
            },
          }} />}
          label="Значения параметров"
          sx={{
            '& .MuiSvgIcon-root': { fontSize: 18 },
          }}
        />
        <FormControlLabel
          value="chart"
          control={<Radio size="small" sx={{
            color: '#A0A3BD',
            '&.Mui-checked': {
              color: '#5379F8',
            },
          }} />}
          label="График"
          sx={{
            '& .MuiSvgIcon-root': { fontSize: 18 },
          }}
        />
      </RadioGroup>
    </Box>
  );
};

interface AmpProgressBarProps {
  amp: number;
}

const AmpProgressBar: React.FC<AmpProgressBarProps> = ({ amp }) => {
  const maxAmpValue = 5;
  const progressPercentage = (amp / maxAmpValue) * 100;

  return (
    <Box sx={{ width: '100%', mt: 2, mb: 1 }}>
      <Box
        sx={{
          backgroundColor: '#E6ECFF',
          borderRadius: 1,
          padding: '7px',
          display: 'inline-block',
          width: 'calc(100% - 10px)',
        }}
      >
        <Box
          sx={{
            height: 12,
            borderRadius: 0.5,
            backgroundColor: '#9EB4FF',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <Box
            sx={{
              height: '100%',
              width: `${progressPercentage}%`,
              backgroundColor: '#5379F8',
              borderRadius: 0.5,
              transition: 'width 0.5s ease-in-out',
            }}
          />
        </Box>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="body2" sx={{ color: '#A0A3BD', display: 'flex', alignItems: 'center' }}>
          <GetAppIcon sx={{ fontSize: '1rem', mr: 0.5 }} />
          0 A
        </Typography>
        <Typography variant="body2" sx={{ color: '#A0A3BD', display: 'flex', alignItems: 'center' }}>
          5 A
          <FileUploadIcon sx={{ fontSize: '1rem', ml: 0.5 }} />
        </Typography>
      </Box>
    </Box>
  );
};

interface TableHeaderCellWithSearchProps {
  label: string;
  onSearch: (searchTerm: string) => void;
  onSort: () => void;
  sortDirection: SortDirection;
  sortActive: boolean;
}

const TableHeaderCellWithSearch: React.FC<TableHeaderCellWithSearchProps> = ({ label, onSearch, onSort, sortDirection, sortActive }) => {
  const [searchTerm, setSearchTerm] = useState<string>('');

  const handleSearchChange: TextFieldProps['onChange'] = (event) => {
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
        InputProps={{
          disableUnderline: true,
          sx: { fontSize: '0.9rem' },
        }}
      />
    </TableCell>
  );
};

interface TableActionsProps {
  selectedRows: number[];
  onAction: (action: string, selectedRows: number[]) => void;
}

const TableActions: React.FC<TableActionsProps> = ({ selectedRows, onAction }) => {
  const [action, setAction] = useState<string>('');
  
  const handleActionChange = (event: SelectChangeEvent<string>) => {
    const selectedAction = event.target.value;
    setAction(selectedAction);
    if (selectedAction) {
      onAction(selectedAction, selectedRows);
      setAction('');
    }
  };

  return (
    <FormControl size="small" sx={{ minWidth: 120 }}>
      <Select<string>
        value={action}
        onChange={handleActionChange}
        displayEmpty
      >
        <MenuItem value="" disabled>
          Действия
        </MenuItem>
        <MenuItem value="delete">Удалить выбранные</MenuItem>
      </Select>
    </FormControl>
  );
};

interface CustomPaginationProps {
  count: number;
  page: number;
  onPageChange: (event: unknown, newPage: number) => void;
  rowsPerPage: number;
  onRowsPerPageChange: (event: SelectChangeEvent<number>) => void;
}

const CustomPagination: React.FC<CustomPaginationProps> = ({ count, page, onPageChange, rowsPerPage, onRowsPerPageChange }) => {
  const totalPages = Math.ceil(count / rowsPerPage);
  const [inputPage, setInputPage] = useState<string | number>(page + 1);

  useEffect(() => {
    setInputPage(page + 1);
  }, [page]);

  const handleInputChange: TextFieldProps['onChange'] = (event) => {
    const value = event.target.value;
    setInputPage(value);
  };

  const handleInputBlur = () => {
    let newPage = parseInt(inputPage as string, 10);
    if (isNaN(newPage) || newPage < 1) {
      newPage = 1;
    } else if (newPage > totalPages) {
      newPage = totalPages;
    }
    onPageChange(null, newPage - 1);
    setInputPage(newPage);
  };

  const handleNextPage = () => {
    if (page < totalPages - 1) {
      onPageChange(null, page + 1);
    }
  };

  const handlePrevPage = () => {
    if (page > 0) {
      onPageChange(null, page - 1);
    }
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <IconButton onClick={handlePrevPage} disabled={page === 0} size="small">
          <ArrowBackIosNewIcon sx={{ fontSize: '1.2rem' }} />
        </IconButton>
        <TextField
          variant="outlined"
          size="small"
          value={inputPage}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          sx={{
            width: 40,
            mx: 1,
            textAlign: 'center',
            '& input': {
              textAlign: 'center',
              fontSize: '0.9rem',
              padding: '8px 4px',
            },
          }}
        />
        <Typography variant="body2" color="text.secondary">
          из {totalPages}
        </Typography>
        <IconButton onClick={handleNextPage} disabled={page === totalPages - 1} size="small">
          <ArrowForwardIosIcon sx={{ fontSize: '1.2rem' }} />
        </IconButton>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', ml: 4 }}>
        <Typography variant="body2" color="text.secondary" sx={{ mr: 1 }}>
          Строк на странице
        </Typography>
        <FormControl variant="outlined" size="small">
          <Select<number>
            value={rowsPerPage}
            onChange={onRowsPerPageChange}
            sx={{ fontSize: '0.875rem' }}
          >
            <MenuItem value={5}>5</MenuItem>
            <MenuItem value={10}>10</MenuItem>
            <MenuItem value={15}>15</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </Box>
  );
};


export default function NewTable() {
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [filteredRows, setFilteredRows] = useState<RowData[]>(allRows);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [expandedRows, setExpandedRows] = useState<{ [key: number]: boolean }>({});

  const [sortedParameters, setSortedParameters] = useState<{ [key: number]: Parameter[] }>({});

  const [searchQueries, setSearchQueries] = useState<SearchQueries>({
    registrator: '',
    parameterNameOrInt: '',
    valueAmpOrState: ''
  });

  const [sortConfig, setSortConfig] = useState<SortConfig>({
    key: null,
    direction: 'asc',
  });

  const [displayMode, setDisplayMode] = useState<'table' | 'simplified'>('table');

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };
  
  const handleChangeRowsPerPage = (event: SelectChangeEvent<number>) => {
    setRowsPerPage(parseInt(String(event.target.value), 10));
    setPage(0);
  };


  const handleSelectAllClick = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      const newSelecteds = filteredRows.map((n) => n.id);
      setSelectedRows(newSelecteds);
      return;
    }
    setSelectedRows([]);
  };

  const handleRowClick = ( id: number) => {
    const selectedIndex = selectedRows.indexOf(id);
    let newSelected: number[] = [];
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
  const isItemSelected = (id: number): boolean => selectedRows.indexOf(id) !== -1;

  const handleSearchChange = (field: keyof SearchQueries) => (searchTerm: string) => {
    setSearchQueries(prevQueries => ({
      ...prevQueries,
      [field]: searchTerm
    }));
  };
  
  const handleSort = (key: SortKey) => {
    let direction: SortDirection = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const handleDelete = () => {
    const newRows = allRows.filter(row => !selectedRows.includes(row.id));
    setFilteredRows(newRows);
    setSelectedRows([]);
  };

  const toggleExpand = (id: number) => {
    setExpandedRows(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleToggleDisplayMode = () => {
    setDisplayMode(prevMode => (prevMode === 'table' ? 'simplified' : 'table'));
  };


  useEffect(() => {
    setPage(0);
    let tempRows: RowData[] = [...allRows];

    // Логика фильтрации
    tempRows = tempRows.filter(row => {
      const registratorMatch = row.registrator.toLowerCase().includes(searchQueries.registrator.toLowerCase());

      const parametersMatch = row.parameters.some(param => {
        const paramSearchTerm = searchQueries.parameterNameOrInt.toLowerCase();
        const valueSearchTerm = searchQueries.valueAmpOrState.toLowerCase();

        const nameOrIntMatch = param.name.toLowerCase().includes(paramSearchTerm) || param.int.toString().toLowerCase().includes(paramSearchTerm);
        const ampOrStateMatch = param.amp.toString().toLowerCase().includes(valueSearchTerm) || param.state.toString().toLowerCase().includes(valueSearchTerm);

        return nameOrIntMatch && ampOrStateMatch;
      });

      const hasMatchingParameters = searchQueries.parameterNameOrInt || searchQueries.valueAmpOrState ? parametersMatch : true;

      return registratorMatch && hasMatchingParameters;
    });


    const newSortedParameters: { [key: number]: Parameter[] } = {};
    tempRows.forEach(row => {
      let sortedParams = [...row.parameters];
      if (sortConfig.key === 'parameterName') {
        sortedParams.sort((a, b) => {
          const aName = a.name.toLowerCase();
          const bName = b.name.toLowerCase();
          if (aName < bName) return sortConfig.direction === 'asc' ? -1 : 1;
          if (aName > bName) return sortConfig.direction === 'asc' ? 1 : -1;
          return 0;
        });
      } else if (sortConfig.key === 'parameterAmp') {
        sortedParams.sort((a, b) => {
          const aAmp = a.amp;
          const bAmp = b.amp;
          if (aAmp < bAmp) return sortConfig.direction === 'asc' ? -1 : 1;
          if (aAmp > bAmp) return sortConfig.direction === 'asc' ? 1 : -1;
          return 0;
        });
      }
      newSortedParameters[row.id] = sortedParams;
    });
    setSortedParameters(newSortedParameters);

    // Сортировка верхнего уровня (Регистратор)
    if (sortConfig.key === 'registrator') {
      tempRows.sort((a, b) => {
        const aValue = a.registrator;
        const bValue = b.registrator;
        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    setFilteredRows(tempRows);
  }, [searchQueries, sortConfig]);

  return (
    <ThemeProvider theme={theme}>
      <Typography variant="body2" sx={{ mb: 2, display: 'flex', gap: 2, alignItems: 'center', fontWeight: 'bold', fontSize: 20, color: '#000000', mr: 1 }}>
        Список фильтров <FilterListIcon />
      </Typography>
      <Box
        sx={{
          gap: 5,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          p: 1,
          mb: 2,
          borderBottom: '1px solid #EDEDED',
          borderLeft: '1px solid #EDEDED',
          
        }}
      >
        <Box><DisplayOptions /></Box>
        <Box>
          <Typography variant="body1" sx={{ mr: 2, color: '#000000' }}>
            Выбрать тип параметра:
          </Typography>
          <ParametersSelect parameters={allParameters} label="Параметры" />
        </Box>
        <Box>
          <Typography variant="body1" sx={{ mr: 2, color: '#000000' }}>
            Выбрать тип значения:
          </Typography>
          <ParametersSelect parameters={allValue} label="Значения" />
        </Box>
      </Box>


      <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <TableActions
          selectedRows={selectedRows}
          onAction={(action) => {
            if (action === 'delete') {
              handleDelete();
            }
          }}
        />
        <Button
          variant="outlined"
          onClick={handleToggleDisplayMode}
        >
          {displayMode === 'table' ? 'Упрощенный вид' : 'Табличный вид'}
        </Button>
      </Box>


      {displayMode === 'table' ? (
        // ТАБЛИЧНОЕ ОТОБРАЖЕНИЕ
        <TableContainer component={Paper} sx={{ fontFamily: "'Open Sans', sans-serif", boxShadow: 'none',overflowX:'visible', border: 'none' }}>
          <Table stickyHeader aria-label="analyze table">
            <TableHead>
              <TableRow>
                <TableCell padding="checkbox" sx={{ borderBottom: '2px solid #ABB5C6ff' }}>
                  <Checkbox
                    indeterminate={selectedRows.length > 0 && selectedRows.length < filteredRows.length}
                    checked={filteredRows.length > 0 && selectedRows.length === filteredRows.length}
                    onChange={handleSelectAllClick}
                  />
                </TableCell>
                <TableHeaderCellWithSearch
                  label="Регистратор"
                  onSearch={handleSearchChange('registrator')}
                  onSort={() => handleSort('registrator')}
                  sortActive={sortConfig.key === 'registrator'}
                  sortDirection={sortConfig.direction}
                />
                <TableHeaderCellWithSearch
                  label="Параметр"
                  onSearch={handleSearchChange('parameterNameOrInt')}
                  onSort={() => handleSort('parameterName')}
                  sortActive={sortConfig.key === 'parameterName'}
                  sortDirection={sortConfig.direction}
                />
                <TableHeaderCellWithSearch
                  label="Значения"
                  onSearch={handleSearchChange('valueAmpOrState')}
                  onSort={() => handleSort('parameterAmp')}
                  sortActive={sortConfig.key === 'parameterAmp'}
                  sortDirection={sortConfig.direction}
                />
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredRows
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((row) => {
                  const currentParameters: Parameter[] = sortedParameters[row.id] || row.parameters;
                  const isRowSelected = isItemSelected(row.id);
                  const isExpanded = expandedRows[row.id];
                  const parametersToShow = isExpanded || currentParameters.length <= 3 ? currentParameters : currentParameters.slice(0, 3);

                  return (
                    <TableRow key={row.id}>
                      <TableCell padding="checkbox">
                        <Checkbox
                          checked={isRowSelected}
                          onChange={(event) => handleRowClick( row.id)} // event теперь имеет правильный тип
                        />
                      </TableCell>
                      <TableCell component="th" scope="row">
                        <Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                              {row.registrator}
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
                      </TableCell>
                      <TableCell sx={{ pr: 0 }}>
                        {parametersToShow.map((param, index) => (
                          <Box key={index} sx={{ pb: 1, mb: 2, borderBottom: '1px solid #C9CFDA',width:240, height: 53 }}>
                            <Typography variant="body1">
                              {param.name}
                            </Typography>
                            <Typography variant="body2" sx={{ color: '#ABB5C6' }}>
                              Значение в интервале: {param.int}
                            </Typography>
                          </Box>
                        ))}
                        {row.parameters.length > 3 && (
                          <Box sx={{ height: 33, pl: 0, display: 'flex', justifyContent: 'left', alignItems: 'flex-start', borderBottom: 'none', }}>
                            <Button sx={{ pl: 0, textDecoration: 'underline', color: '#5379F8' }}
                              variant="text" size="small" onClick={() => toggleExpand(row.id)}>
                              {isExpanded ? 'Скрыть' : '+ Показать ещё параметры (' + (row.parameters.length - 3) + ')'}
                            </Button>
                          </Box>
                        )}
                      </TableCell>
                      <TableCell sx={{ pl: 0 }}>
                        {parametersToShow.map((param, index) => (
                          <Box key={index} sx={{ gap: 5, display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1, mb: 2, borderBottom: '1px solid #C9CFDA', height: 53 }}>
                            <Box sx={{ width: 70 }}>
                              <Typography variant="body2" >
                                {param.amp} A
                              </Typography>
                              <Typography variant="body2" sx={{ color: '#ABB5C6' }}>
                                {param.state}%
                              </Typography>
                            </Box>
                            <AmpProgressBar amp={param.amp} />
                          </Box>
                        ))}
                        {row.parameters.length > 3 && (
                          <Box sx={{ height: 33, }}></Box>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
            </TableBody>
          </Table>
          <CustomPagination
            count={filteredRows.length}
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </TableContainer>

      ) : (
        // УПРОЩЕННОЕ ОТОБРАЖЕНИЕ
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, p: 2, justifyContent: 'flex-start' }}>
          {filteredRows.map((row) => (
            <Paper key={row.id} sx={{ p: 2, flex: '1 1 300px', maxWidth: 400 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, pb: 1 }}>
                <IconButton size="small" sx={{ ml: 'auto' }}>
                  <MoreHorizIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                </IconButton>
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', }}>
                <RouterOutlinedIcon sx={{ fontSize: '10rem' }} />
                <Box sx={{ mb: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    {row.registrator}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    ID:
                    <Link href="#" underline="hover" sx={{ ml: 0.5 }}>
                      {row.link}
                    </Link>
                    <OpenInNewIcon sx={{ fontSize: '1rem', color: '#ABB5C6', ml: 0.5 }} />
                  </Typography>
                </Box>
                <Accordion sx={{ boxShadow: 'none' }}>
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls={`panel-content-${row.id}`}
                    id={`panel-header-${row.id}`}
                    sx={{ p: 0 }}
                  >
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                      Параметры ({row.parameters.length})
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ p: 0 }}>
                    {row.parameters.map((param, index) => (
                      <Box key={index} sx={{ mb: 1, pb: 1, borderBottom: '1px solid #C9CFDA' }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                          {param.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Значение в интервале: {param.int}
                        </Typography>
                        <Typography variant="body2" sx={{ mt: 1 }}>
                          Амплитуда: {param.amp} A, Состояние: {param.state}%
                        </Typography>
                      </Box>
                    ))}
                  </AccordionDetails>
                </Accordion>
              </Box>
            </Paper>
          ))}
        </Box>
      )}
    </ThemeProvider>
  );
}