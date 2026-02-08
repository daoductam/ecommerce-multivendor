import { Alert, Button } from '@mui/material';
import React, { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../../State/Store';
import { verifySellerEmail } from '../../../State/seller/sellerAuthSlice';

const VerifySeller = () => {
    const { otp } = useParams();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { sellerAuth } = useAppSelector(store => store);

    useEffect(() => {
        if (otp) {
            dispatch(verifySellerEmail(otp));
        }
    }, [otp]);

    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-5">
            {sellerAuth.loading ? (
                <>
                    <h1 className="text-3xl font-bold text-primary-color">Đang xác thực tài khoản...</h1>
                    <p className="text-gray-600">Vui lòng chờ trong giây lát trong khi chúng tôi kiểm tra mã của bạn.</p>
                </>
            ) : sellerAuth.isVerified ? (
                <Alert severity="success">
                    Xác thực thành công! Giờ bạn có thể đăng nhập để bắt đầu bán hàng.
                </Alert>
            ) : sellerAuth.error ? (
                <Alert severity="error">
                    {sellerAuth.error}
                </Alert>
            ) : null}
            
            <Button 
                onClick={() => navigate("/become-seller")}
                variant="outlined"
            >
                Quay lại trang đăng ký
            </Button>
        </div>
    )
}

export default VerifySeller;
