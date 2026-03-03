import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button, Alert, Slide } from '@mui/material';
import Fade from '@mui/material/Fade';
import { deleteDialogAlert, deleteDialogButtonCancel, primaryButtonStyle } from '../../assets/scss/components/generalStyle';

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Fade in={props.in} ref={ref} {...props} />;
});

const DeleteDialog = ({ open, onClose, onConfirm, name }) => {
  return (
    <Dialog open={open} TransitionComponent={Transition} keepMounted onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle sx={{ color: '#545454', textAlign: 'center', fontSize: '1.6rem', fontWeight: '600' }}>Delete {name}?</DialogTitle>
      <DialogContent>
        <DialogContentText sx={{ textAlign: 'center' }}>
          Are you sure you want to delete <strong>{name}</strong>? This action cannot be undone.
        </DialogContentText>
        <Alert
          severity="warning"
          sx={{
            ...deleteDialogAlert
          }}
        >
          Warning: Deleting this will permanently remove it.
        </Alert>
      </DialogContent>
      <DialogActions sx={{ textAlign: 'center', justifyContent: 'center', paddingTop: '0' }}>
        <Button onClick={onClose} variant="contained" color="secondary" sx={{ color: 'white', ...deleteDialogButtonCancel }}>
          cancel
        </Button>
        <Button onClick={onConfirm} variant="contained" color="secondary" sx={{ textTransform: 'none', ...primaryButtonStyle }}>
          Yes, Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteDialog;
