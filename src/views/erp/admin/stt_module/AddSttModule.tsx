import api from '../../../../api/axios.js';
import { TextField, Button, Stack, IconButton, Grid } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import MainCard from 'ui-component/cards/MainCard';
import * as React from 'react';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { inputStyle, popup_form_cls } from '../../../../assets/scss/components/formStyles.js';
import { setLoading, setError, setAddSttMod, setUpdateSttMod, clearError } from '../../../../store/slices/sttModuleSlice.js';
import { primaryButtonStyle } from '../../../../assets/scss/components/generalStyle.js';
import { showSnackbar } from '../../../../store/slices/snackbarSlice.js';
import { AppDispatch, RootState } from '../../../../store/store';

type AddSttModuleProps = {
  CloseEvent: () => void;
  editModaVar: number | null;
};

type ModuleForm = {
  module_name: string;
  price: number | string;
  description: string;
};

type ModuleResponse = {
  id: number;
  module_name: string;
  price: number;
  description: string;
};

const AddSttModule: React.FC<AddSttModuleProps> = ({ CloseEvent, editModaVar }) => {
  const dispatch: AppDispatch = useDispatch();
  const { error, loading } = useSelector((state: RootState) => state.sttModule);

  const [modForm, setModForm] = useState<ModuleForm>({
    module_name: '',
    price: '',
    description: ''
  });

  const handleChanged = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setModForm({
      ...modForm,
      [name]: value
    });
  };

  useEffect(() => {
    dispatch(clearError());
  }, [editModaVar]);

  useEffect(() => {
    if (editModaVar) {
      const fetchModule = async (): Promise<void> => {
        try {
          const res = await api.get(`stt_modules/${editModaVar}`);
          const data = res.data?.data;
          setModForm(data);
        } catch (err) {
          console.error('Error fetching module:', err);
        } finally {
          console.log('All are perfect');
        }
      };
      fetchModule();
    }
  }, [editModaVar]);

  const moduleDataSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(setLoading(true));

    try {
      let res;
      const moduleName = modForm.module_name;

      if (editModaVar) {
        res = await api.put(`stt_modules/${editModaVar}`, modForm);
      } else {
        res = await api.post('stt_modules', modForm);
      }

      const resData: ModuleResponse = res.data?.data;
      if (!resData || !resData.id) {
        throw new Error('Invalid response structure');
      }

      if (editModaVar) {
        dispatch(setUpdateSttMod(resData));
      } else {
        dispatch(setAddSttMod(resData));
      }

      dispatch(
        showSnackbar({
          message: editModaVar ? `Module "${moduleName}" updated successfully!` : `Module "${moduleName}" added successfully!`,
          severity: 'success'
        })
      );

      CloseEvent();
    } catch (err: any) {
      const backendErrors = err.response?.data?.errors || {};

      // Laravel errors → Redux format
      const formattedErrors = Object.keys(backendErrors).reduce((acc, key) => {
        acc[key] = backendErrors[key][0];
        return acc;
      }, {});

      dispatch(setError(formattedErrors));
      dispatch(
        showSnackbar({
          message: err.response?.data?.message || 'Something went wrong',
          severity: 'error'
        })
      );
    } finally {
      dispatch(setLoading(false));
    }
  };

  const buttonLabel = loading ? (editModaVar ? 'Updating...' : 'Submitting...') : editModaVar ? 'Update Module' : 'Add Module';

  return (
    <>
      <MainCard sx={{ ...popup_form_cls }} title={editModaVar ? 'Edit Module' : 'Add Module'} className="modal-pop-cls">
        <Stack direction="row" justifyContent="flex-end" position={'absolute'} right={8} top={8}>
          <IconButton onClick={CloseEvent}>
            <CloseIcon />
          </IconButton>
        </Stack>
        <form onSubmit={moduleDataSubmit} style={{ padding: '0' }}>
          <Stack spacing={2} sx={{ width: '100%' }}>
            <Stack spacing={2} direction="row">
              <TextField
                type="text"
                name="module_name"
                id="outlined-basic"
                label="Module Name"
                variant="outlined"
                autoComplete="new-module_name"
                size="small"
                onChange={handleChanged}
                value={modForm.module_name}
                sx={{
                  flex: 1,
                  ...inputStyle
                }}
                error={!!error?.module_name}
                helperText={error?.module_name}
              />
              <TextField
                type="number"
                name="price"
                id="outlined-basic"
                label="Price"
                variant="outlined"
                autoComplete="new-price"
                size="small"
                onChange={handleChanged}
                value={modForm.price}
                sx={{
                  flex: 1,
                  ...inputStyle
                }}
                error={!!error?.price}
                helperText={error?.price}
              />
            </Stack>
            <Stack spacing={2} direction="row">
              <TextField
                multiline
                minRows={8}
                maxRows={12}
                type="text"
                name="description"
                id="outlined-basic"
                label="description"
                variant="outlined"
                autoComplete="new-description"
                size="small"
                onChange={handleChanged}
                value={modForm.description}
                sx={{
                  flex: 1,
                  ...inputStyle
                }}
                error={!!error?.description}
                helperText={error?.description}
              />
            </Stack>
            <Stack direction="row" justifyContent="center" spacing={2}>
              <Button type="submit" variant="contained" style={{ marginTop: '0.8rem', ...primaryButtonStyle }}>
                {buttonLabel}
              </Button>
            </Stack>
          </Stack>
        </form>
      </MainCard>
    </>
  );
};

export default AddSttModule;
