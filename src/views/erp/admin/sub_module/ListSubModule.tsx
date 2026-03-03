import api from '../../../../api/axios.js';
import * as React from 'react';
import {
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Button,
  Stack,
  Modal,
  TextField,
  Chip,
  Select,
  MenuItem,
  InputAdornment,
  IconButton,
  Divider,
  Tooltip,
  Menu,
  ListItemIcon
} from '@mui/material';

import AddCircleIcon from '@mui/icons-material/AddCircle';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import SearchIcon from '@mui/icons-material/Search';
import RefreshIcon from '@mui/icons-material/Refresh';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import LoopIcon from '@mui/icons-material/Loop';
import MoreVertIcon from '@mui/icons-material/MoreVert';

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import DeleteDialog from '../../../../ui-component/dialog-box/DeleteDialog.jsx';
import NoDataFound from '../../../../ui-component/common/NoDataFound.jsx';
import AddSubModule from './AddSubModule';

import { setAllSubMod, setDeleteSubMod, setLoading, setError } from '../../../../store/slices/subModuleSlice.js';

import {
  loadingIconStyle,
  primaryButtonStyle,
  actionIconButtonStyle,
  compactTextFieldStyle
} from '../../../../assets/scss/components/generalStyle.js';
import { showSnackbar } from '../../../../store/slices/snackbarSlice.js';
// import { SttModuleType } from 'types/sttModule.types.js';
// import { RootState } from 'store/store.js';
import { AppDispatch, RootState } from '../../../../store/store';
// import { subModuleType } from 'types/subModule.types.js';
import { subModuleType } from '../../../../types/subModule.types.js';

type ApiResponse<T> = {
  data: T;
  message: string;
};

const ListSubModule: React.FC = () => {
  const dispatch: AppDispatch = useDispatch();
  const { error, loading, subModArr } = useSelector((state: RootState) => state.subModule);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(7);
  const [searchText, setSearchText] = useState('');

  // 🔹 Status + Filters
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [showFilters, setShowFilters] = useState(false);

  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  // temp values (Apply / Reset UX)
  const [tempMinPrice, setTempMinPrice] = useState('');
  const [tempMaxPrice, setTempMaxPrice] = useState('');

  // Modal & delete
  const [openMode, setOpenMode] = useState(false);
  const [editModalId, setEditModalId] = useState<number | null>(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [selectedName, setSelectedName] = useState('');

  // Action menu
  const [anchorEl, setAnchorEl] = useState(null);
  const [actionRow, setActionRow] = useState<subModuleType | null>(null);
  const openMenu = Boolean(anchorEl);

  const handleMenuOpen = (e: React.MouseEvent<HTMLElement>, row: subModuleType) => {
    setAnchorEl(e.currentTarget);
    setActionRow(row);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setActionRow(null);
  };

  // Fetch data
  const fetchData = async () => {
    dispatch(setLoading(true));
    try {
      const res = await api.get<ApiResponse<subModuleType[]>>('/stt_sub_modules');
      console.log('sub mod data is..', res.data);
      dispatch(setAllSubMod(res.data || []));
    } catch (err: any) {
      dispatch(setError(err.message));
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    console.log('log this', subModArr);
  }, []);

  // Delete
  const handleConfirmDelete = async () => {
    try {
      await api.delete(`/stt_modules/${selectedId}`);
      dispatch(setDeleteSubMod(selectedId));
      dispatch(
        showSnackbar({
          message: `"${selectedName}" deleted successfully!`,
          severity: 'success'
        })
      );
    } catch {
      dispatch(
        showSnackbar({
          message: `Failed to delete "${selectedName}"`,
          severity: 'error'
        })
      );
    }
    setOpenDelete(false);
  };

  const handleOpenDelete = () => {
    setSelectedId(actionRow.id);
    setSelectedName(actionRow.sub_module_name);
    setOpenDelete(true);
    handleMenuClose();
  };

  const handleChangeCloseMode = () => {
    setOpenMode(false);
  };

  const handleChangeOpenMode = (id: number | null = null) => {
    setOpenMode(true);
    setEditModalId(id);
    handleMenuClose();
  };

  // 🔹 FILTER LOGIC (SEARCH + STATUS + PRICE)
  const filteredData = subModArr.filter((item) => {
    const matchesSearch = item.sub_module_name.toLowerCase().includes(searchText.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || item.status === statusFilter;

    const price = Number(item.price || 0);
    const matchesMin = minPrice === '' || price >= Number(minPrice);
    const matchesMax = maxPrice === '' || price <= Number(maxPrice);

    return matchesSearch && matchesStatus && matchesMin && matchesMax;
  });

  // Export CSV
  const exportCSV = () => {
    const headers = ['Module Name', 'Price', 'Description', 'Status'];
    const rows = filteredData.map((r: any) => [r.sub_module_name, r.price, r.description || '', r.status || '']);

    const csv = headers.join(',') + '\n' + rows.map((r: any) => r.join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'stt_modules.csv';
    a.click();
  };

  const columns = [{ label: 'Sno#' }, { label: 'Module Name' }, { label: 'Price' }, { label: 'Description' }, { label: 'Action' }];
  const columnsCount = columns.length;

  return (
    <>
      {/* MODAL */}
      <Modal open={openMode} onClose={handleChangeCloseMode}>
        <AddSubModule CloseEvent={handleChangeCloseMode} editModaVar={editModalId} />
      </Modal>

      {/* TOP BAR */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-2">
        <div className="flex flex-wrap gap-2 items-center">
          <Button
            variant="contained"
            startIcon={<AddCircleIcon />}
            sx={{ ...primaryButtonStyle }}
            // onClick={() => {
            //   setEditModalId(null);
            //   setOpenMode(true);
            // }}
            onClick={() => handleChangeOpenMode(null)}
          >
            New Module
          </Button>

          {[
            ['ALL', 'All'],
            ['NOT_STARTED', 'Not Started'],
            ['IN_PROGRESS', 'In Progress'],
            ['ON_HOLD', 'On Hold'],
            ['CANCELLED', 'Cancelled'],
            ['FINISHED', 'Finished']
          ].map(([key, label]) => (
            <Chip key={key} label={label} variant={statusFilter === key ? 'filled' : 'outlined'} onClick={() => setStatusFilter(key)} />
          ))}
        </div>

        <Button
          size="small"
          variant={showFilters ? 'contained' : 'outlined'}
          startIcon={<FilterAltIcon />}
          onClick={() => setShowFilters(!showFilters)}
        >
          Filters
        </Button>
      </div>

      <Paper sx={{ p: 2, pb: 0, borderRadius: 3 }}>
        {/* 🔹 ADVANCED FILTER PANEL */}
        {showFilters && (
          <Paper sx={{ p: 1.5, mb: 2, border: '1px solid #e5e7eb', backgroundColor: '#f9fafb' }}>
            <div className="flex flex-wrap gap-2 items-center">
              <TextField
                size="small"
                label="Min Price"
                type="number"
                value={tempMinPrice}
                onChange={(e) => setTempMinPrice(e.target.value)}
                {...compactTextFieldStyle}
              />
              <TextField
                size="small"
                label="Max Price"
                type="number"
                value={tempMaxPrice}
                onChange={(e) => setTempMaxPrice(e.target.value)}
                {...compactTextFieldStyle}
              />
              <Button
                size="small"
                variant="contained"
                onClick={() => {
                  setMinPrice(tempMinPrice);
                  setMaxPrice(tempMaxPrice);
                  setShowFilters(false);
                }}
              >
                Apply
              </Button>
              <Button
                size="small"
                variant="outlined"
                onClick={() => {
                  setTempMinPrice('');
                  setTempMaxPrice('');
                  setMinPrice('');
                  setMaxPrice('');
                }}
              >
                Reset
              </Button>
            </div>
          </Paper>
        )}

        {/* TOOLBAR */}
        <Paper sx={{ p: 1.5, mb: 2, border: '1px solid #e5e7eb', borderRadius: 2 }}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-2">
            <div className="flex flex-wrap gap-2 items-center">
              <Select
                size="small"
                value={rowsPerPage}
                onChange={(e) => {
                  setRowsPerPage(e.target.value);
                  setPage(0);
                }}
                sx={{ height: 32, minWidth: 60 }}
              >
                <MenuItem value={7}>7</MenuItem>
                <MenuItem value={25}>25</MenuItem>
                <MenuItem value={100}>100</MenuItem>
              </Select>

              <Button size="small" variant="outlined" onClick={exportCSV} sx={{ height: 32 }}>
                Export
              </Button>

              <IconButton size="small" onClick={fetchData}>
                <RefreshIcon />
              </IconButton>
            </div>

            <TextField
              size="small"
              placeholder="Search..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                )
              }}
              sx={{ width: { xs: '100%', md: 260 } }}
            />
          </div>
        </Paper>

        {/* TABLE */}
        <Paper sx={{ borderRadius: 2 }}>
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  {columns.map((col) => (
                    <TableCell
                      key={col.label}
                      align={col.label === 'Action' ? 'right' : 'left'}
                      sx={{
                        minWidth: 100,
                        fontWeight: 600,
                        backgroundColor: '#f5f7fa'
                      }}
                    >
                      {col.label}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {(() => {
                  let tableContent;

                  if (loading) {
                    tableContent = (
                      <TableRow>
                        <TableCell colSpan={columnsCount} align="center">
                          <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                            <LoopIcon sx={{ ...loadingIconStyle }} />
                            <Typography variant="body2">Loading...</Typography>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    );
                  } else if (error && typeof error !== 'object') {
                    tableContent = (
                      <TableRow>
                        <TableCell colSpan={columnsCount} align="center" sx={{ color: 'red' }}>
                          Error: {error}
                        </TableCell>
                      </TableRow>
                    );
                  } else if (filteredData.length) {
                    tableContent = filteredData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row, index) => (
                      <TableRow key={row.id} hover>
                        <TableCell>{index + 1}</TableCell>
                        <TableCell sx={{ fontWeight: 500 }}>{row.sub_module_name}</TableCell>
                        <TableCell>{row.price}</TableCell>
                        <TableCell>{row.description || '-'}</TableCell>
                        <TableCell align="right">
                          <Tooltip title="Actions">
                            <IconButton size="small" onClick={(e) => handleMenuOpen(e, row)} sx={actionIconButtonStyle}>
                              <MoreVertIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    ));
                  } else {
                    tableContent = (
                      <TableRow>
                        <TableCell colSpan={columnsCount} align="center">
                          <NoDataFound message="No Module Found" onAddClick={() => handleChangeOpenMode(null)} />
                        </TableCell>
                      </TableRow>
                    );
                  }

                  return tableContent;
                })()}
              </TableBody>
            </Table>
          </TableContainer>

          <Divider />

          <TablePagination
            rowsPerPageOptions={[7, 25, 100]}
            component="div"
            count={filteredData.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={(e, p) => setPage(p)}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(+e.target.value);
              setPage(0);
            }}
            sx={{
              '& .MuiToolbar-root': {
                padding: 0,
                minHeight: '70px'
              }
            }}
          />
        </Paper>
      </Paper>

      {/* ACTION MENU */}
      <Menu
        anchorEl={anchorEl}
        open={openMenu}
        onClose={handleMenuClose}
        PaperProps={{
          sx: {
            borderRadius: 2,
            minWidth: 160,
            boxShadow: '0px 8px 24px rgba(0,0,0,0.08)'
          }
        }}
      >
        <MenuItem onClick={() => handleChangeOpenMode(actionRow?.id)}>
          <ListItemIcon>
            <EditIcon fontSize="small" />
          </ListItemIcon>
          Edit
        </MenuItem>

        <MenuItem onClick={() => handleOpenDelete()} sx={{ color: '#dc2626' }}>
          <ListItemIcon>
            <DeleteIcon fontSize="small" sx={{ color: '#dc2626' }} />
          </ListItemIcon>
          Delete
        </MenuItem>
      </Menu>

      <DeleteDialog open={openDelete} onClose={() => setOpenDelete(false)} onConfirm={handleConfirmDelete} name={selectedName} />
    </>
  );
};

export default ListSubModule;
