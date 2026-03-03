// import api from '../../../api/axios.js';
// import { TextField, Button, Stack, IconButton, Grid } from '@mui/material';
// import CloseIcon from '@mui/icons-material/Close';
// import MainCard from 'ui-component/cards/MainCard';
// import * as React from 'react';
// import { useEffect, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { setLoading, setError, setAddUser, setUpdateUser, clearError } from '../../../store/slices/userSlice.js';
// import { inputStyle, style } from '../../../assets/scss/components/formStyles.js';

// const AddUser = ({ CloseEvent, setSnackOpen, setSnackMessage, setSnackSeverity, editModaVar }) => {
//   const dispatch = useDispatch();
//   const { error, loading } = useSelector((state) => state.user);
//   const [userForm, setUserForm] = useState({
//     username: '',
//     email: '',
//     password: ''
//   });

//   const handleChanged = (e) => {
//     const { name, value } = e.target;
//     setUserForm({
//       ...userForm,
//       [name]: value
//     });
//   };

//   useEffect(() => {
//     dispatch(clearError());
//   }, [editModaVar]);

//   useEffect(() => {
//     if (editModaVar) {
//       const fetchUser = async () => {
//         try {
//           const res = await api.get(`cp_users/${editModaVar}`);
//           const data = res.data?.data;
//           setUserForm({
//             username: data.username,
//             email: data.email,
//             password: ''
//           });
//         } catch (err) {
//           console.error('Error fetching user:', err);
//         } finally {
//           console.log('All are perfect');
//         }
//       };
//       fetchUser();
//     }
//   }, [editModaVar]);

//   const sourceDataSubmit = async (e) => {
//     e.preventDefault();
//     dispatch(setLoading(true));
//     try {
//       if (editModaVar) {
//         console.log('All are perfect ok1');
//         const res = await api.put(`cp_users/${editModaVar}`, userForm);
//         const resData = res.data?.data;
//         if (resData.id) {
//           dispatch(setUpdateUser(resData));
//           setSnackMessage('user updated successfully!');
//         } else {
//           setSnackMessage('Invalid edit response data');
//           setSnackSeverity('error');
//         }
//       } else {
//         const res = await api.post('cp_users', userForm);
//         const resData = res.data?.data;
//         if (resData.id) {
//           dispatch(setAddUser(resData));
//           setSnackMessage('user added successfully!');
//         } else {
//           setSnackMessage('Invalid response data');
//           setSnackSeverity('error');
//         }
//       }

//       setSnackSeverity('success');
//       setSnackOpen(true);
//       CloseEvent();
//     } catch (err) {
//       const backendErrors = err.response?.data?.errors || {};

//       // Laravel errors → Redux format
//       const formattedErrors = Object.keys(backendErrors).reduce((acc, key) => {
//         acc[key] = backendErrors[key][0];
//         return acc;
//       }, {});

//       dispatch(setError(formattedErrors));

//       const errorMessage = editModaVar ? 'Failed to update user' : 'Failed to add user';
//       setSnackMessage(errorMessage || 'Something went wrong');
//       setSnackSeverity('error');
//       setSnackOpen(true);
//     } finally {
//       dispatch(setLoading(false));
//     }
//   };

//   const buttonLabel = loading ? (editModaVar ? 'Updating...' : 'Submitting...') : editModaVar ? 'Update user' : 'Add user';

//   return (
//     <>
//       <MainCard sx={{ ...style }} title={editModaVar ? 'Edit User' : 'Add User'} className="modal-pop-cls">
//         <Stack direction="row" justifyContent="flex-end" position={'absolute'} right={8} top={8}>
//           <IconButton onClick={CloseEvent}>
//             <CloseIcon />
//           </IconButton>
//         </Stack>
//         <form onSubmit={sourceDataSubmit} style={{ Padding: '0' }}>
//           <Stack spacing={2} sx={{ width: '100%' }}>
//             <Stack spacing={2} direction="row">
//               <TextField
//                 type="text"
//                 name="username"
//                 id="outlined-basic"
//                 label="User Name"
//                 variant="outlined"
//                 autoComplete="new-username"
//                 size="small"
//                 onChange={handleChanged}
//                 value={userForm.username}
//                 sx={{
//                   flex: 1,
//                   ...inputStyle
//                 }}
//                 error={!!error?.username}
//                 helperText={error?.username}
//               />
//               <TextField
//                 type="email"
//                 name="email"
//                 id="outlined-basic"
//                 label="Email Address"
//                 variant="outlined"
//                 autoComplete="new-email"
//                 size="small"
//                 onChange={handleChanged}
//                 value={userForm.email}
//                 sx={{
//                   flex: 1,
//                   ...inputStyle
//                 }}
//                 error={!!error?.email}
//                 helperText={error?.email}
//               />
//             </Stack>
//             <Stack spacing={2} direction="row">
//               <TextField
//                 type="password"
//                 name="password"
//                 id="outlined-basic"
//                 label="Password"
//                 variant="outlined"
//                 autoComplete="new-password"
//                 size="small"
//                 onChange={handleChanged}
//                 value={userForm.password}
//                 sx={{
//                   flex: 1,
//                   ...inputStyle
//                 }}
//                 error={!!error?.password}
//                 helperText={error?.password}
//               />
//             </Stack>
//             <Stack direction="row" justifyContent="center" spacing={2}>
//               <Button type="submit" variant="contained" className="addData-button" style={{ marginTop: '0.8rem' }}>
//                 {buttonLabel}
//               </Button>
//             </Stack>
//           </Stack>
//         </form>
//       </MainCard>
//     </>
//   );
// };

// export default AddUser;
