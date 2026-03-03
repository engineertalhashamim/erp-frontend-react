import React from 'react';
import { Stack, Typography, Button } from '@mui/material';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import { primaryButtonStyle } from '../../assets/scss/components/generalStyle';

const NoDataFound = ({ message = 'No Data Found', onAddClick }) => {
  return (
    <Stack alignItems="center" spacing={1.5} py={5}>
      <SearchOffIcon sx={{ fontSize: 48, color: 'text.secondary' }} />
      <Typography variant="h6" color="text.secondary">
        {message}
      </Typography>
      <Typography variant="body2" color="text.disabled">
        Try adjusting filters or add a new item.
      </Typography>
      {onAddClick && (
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddCircleIcon sx={{ fontSize: 0 }} />}
          sx={{ mt: 1, ...primaryButtonStyle }}
          onClick={onAddClick}
        >
          Add New
        </Button>
      )}
    </Stack>
  );
};

export default NoDataFound;
