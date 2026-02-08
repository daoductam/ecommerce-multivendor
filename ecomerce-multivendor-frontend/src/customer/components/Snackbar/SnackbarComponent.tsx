import React from 'react';
import { Snackbar, Alert } from '@mui/material';
import { useAppDispatch, useAppSelector } from '../../../State/Store';
import { closeSnackbar } from '../../../State/SnackbarSlice';

const SnackbarComponent = () => {
    const dispatch = useAppDispatch();
    const snackbar = useAppSelector((state) => state.snackbar);

    const handleClose = (event?: React.SyntheticEvent | Event, reason?: string) => {
        if (reason === 'clickaway') {
            return;
        }
        dispatch(closeSnackbar());
    };

    return (
        <Snackbar 
            open={snackbar.open} 
            autoHideDuration={4000} 
            onClose={handleClose}
            anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        >
            <Alert 
                onClose={handleClose} 
                severity={snackbar.severity} 
                sx={{ width: '100%', fontWeight: 500 }}
                variant="filled"
            >
                {snackbar.message}
            </Alert>
        </Snackbar>
    );
};

export default SnackbarComponent;
