import theme from '../_themes-vars.module.scss';
const loadingIconStyle = {
  fontSize: 28,
  color: 'primary.main',
  animation: 'spin 1s linear infinite',
  '@keyframes spin': {
    '0%': { transform: 'rotate(0deg)' },
    '100%': { transform: 'rotate(360deg)' }
  }
};

const primaryButtonStyle = {
  background: theme.gradientSecondarylightOpacity,
  fontSize: '0.8rem',
  color: '#fff'
};

const deleteDialogAlert = {
  mt: 2,
  background: theme.gradientPrimarylightOpacity,
  color: 'white',
  textAlign: 'center',
  justifyContent: 'center'
};

const deleteDialogButtonCancel = {
  background: theme.deleteDialogButtonCancel,
  fontSize: '0.8rem',
  color: '#fff'
};

const actionIconButtonStyle = {
  backgroundColor: '#f1f5f9',
  '&:hover': {
    backgroundColor: '#e2e8f0'
  }
};

const compactTextFieldStyle = {
  InputProps: {
    sx: {
      padding: '0 8px',
      fontSize: 13
    }
  },
  InputLabelProps: {
    sx: {
      fontSize: 12
      // color: '#000'
    }
  }
};

export { loadingIconStyle, primaryButtonStyle, deleteDialogAlert, deleteDialogButtonCancel, actionIconButtonStyle, compactTextFieldStyle };
