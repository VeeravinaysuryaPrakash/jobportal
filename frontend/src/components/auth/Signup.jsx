import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { RadioGroup } from '../ui/radio-group'
import { Button } from '../ui/button'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { USER_API_END_POINT, OTP_API_BASE } from '@/utils/constant'
import { useI18n } from '@/i18n/useI18n'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { setLoading } from '@/redux/authSlice'
import { Loader2 } from 'lucide-react'

const Signup = () => {

    const [input, setInput] = useState({
        fullname: "",
        email: "",
        phoneNumber: "",
        password: "",
        role: "",
        file: ""
    });
    const [otp, setOtp] = useState("");
    const [otpSent, setOtpSent] = useState(false);
    const [otpVerified, setOtpVerified] = useState(false);
    const [otpLoading, setOtpLoading] = useState(false);
    const {loading,user} = useSelector(store=>store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { t } = useI18n();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }
    const changeFileHandler = (e) => {
        setInput({ ...input, file: e.target.files?.[0] });
    }
    const submitHandler = async (e) => {
        e.preventDefault();
        if (!otpVerified) {
            toast.error("Please verify OTP before signup");
            return;
        }
        const formData = new FormData();    //formdata object
        formData.append("fullname", input.fullname);
        formData.append("email", input.email);
        formData.append("phoneNumber", input.phoneNumber);
        formData.append("password", input.password);
        formData.append("role", input.role);
        if (input.file) {
            formData.append("file", input.file);
        }

        try {
            dispatch(setLoading(true));
            const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
                headers: { 'Content-Type': "multipart/form-data" },
                withCredentials: true,
            });
            if (res.data.success) {
                navigate("/login");
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
        } finally{
            dispatch(setLoading(false));
        }
    }

    const sendOtpHandler = async () => {
        if (!input.phoneNumber || input.phoneNumber.length !== 10) {
            toast.error("Enter valid 10-digit phone number");
            return;
        }
        try {
            setOtpLoading(true);
            const res = await axios.post(`${OTP_API_BASE}/send-otp`, { phone: `+91${input.phoneNumber}` });
            if (res.status === 200) {
                setOtpSent(true);
                toast.success("OTP sent successfully");
            } else {
                toast.error("Failed to send OTP");
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to send OTP");
        } finally {
            setOtpLoading(false);
        }
    }

    const verifyOtpHandler = async () => {
        if (!otp || otp.length !== 6) {
            toast.error("Enter 6-digit OTP");
            return;
        }
        try {
            setOtpLoading(true);
            const res = await axios.post(`${OTP_API_BASE}/verify-otp`, { phone: `+91${input.phoneNumber}`, otp });
            if (res.status === 200) {
                setOtpVerified(true);
                toast.success("OTP verified");
            } else {
                setOtpVerified(false);
                toast.error("OTP verification failed");
            }
        } catch (error) {
            setOtpVerified(false);
            toast.error(error?.response?.data?.message || "OTP verification failed");
        } finally {
            setOtpLoading(false);
        }
    }

    useEffect(()=>{
        if(user){
            navigate("/");
        }
    },[])
    return (
        <div>
            <Navbar />
            <div className='flex items-center justify-center max-w-7xl mx-auto'>
                <form onSubmit={submitHandler} className='w-1/2 border border-gray-200 rounded-md p-4 my-10'>
                    <h1 className='font-bold text-xl mb-5'>Sign Up</h1>
                    <div className='my-2'>
                        <Label>Full Name</Label>
                        <Input
                            type="text"
                            value={input.fullname}
                            name="fullname"
                            onChange={changeEventHandler}
                            placeholder="patel"
                        />
                    </div>
                    <div className='my-2'>
                        <Label>Email</Label>
                        <Input
                            type="email"
                            value={input.email}
                            name="email"
                            onChange={changeEventHandler}
                            placeholder="patel@gmail.com"
                        />
                    </div>
                    <div className='my-2'>
                        <Label>Phone Number</Label>
                        <div className='flex gap-2'>
                            <Input
                                type="text"
                                value={input.phoneNumber}
                                name="phoneNumber"
                                onChange={changeEventHandler}
                                placeholder="8080808080"
                            />
                            <Button type="button" onClick={sendOtpHandler} disabled={otpLoading} className="bg-[#6A38C2] hover:bg-[#5b30a6]">
                                {otpLoading ? "Sending" : (otpSent ? t('resendOtp') : t('sendOtp'))}
                            </Button>
                        </div>
                    </div>
                    {otpSent && (
                        <div className='my-2'>
                            <Label>OTP</Label>
                            <div className='flex gap-2'>
                                <Input
                                    type="text"
                                    value={otp}
                                    onChange={(e)=>setOtp(e.target.value)}
                                    placeholder="Enter 6-digit OTP"
                                    maxLength={6}
                                />
                                <Button type="button" onClick={verifyOtpHandler} disabled={otpLoading || otpVerified} className="bg-green-600 hover:bg-green-700">
                                    {otpVerified ? t('verified') : (otpLoading ? "Verifying" : t('verifyOtp'))}
                                </Button>
                            </div>
                        </div>
                    )}
                    <div className='my-2'>
                        <Label>Password</Label>
                        <Input
                            type="password"
                            value={input.password}
                            name="password"
                            onChange={changeEventHandler}
                            placeholder="patel@gmail.com"
                        />
                    </div>
                    <div className='flex items-center justify-between'>
                        <RadioGroup className="flex items-center gap-4 my-5">
                            <div className="flex items-center space-x-2">
                                <Input
                                    type="radio"
                                    name="role"
                                    value="student"
                                    checked={input.role === 'student'}
                                    onChange={changeEventHandler}
                                    className="cursor-pointer"
                                />
                                <Label htmlFor="r1">Student</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Input
                                    type="radio"
                                    name="role"
                                    value="recruiter"
                                    checked={input.role === 'recruiter'}
                                    onChange={changeEventHandler}
                                    className="cursor-pointer"
                                />
                                <Label htmlFor="r2">Recruiter</Label>
                            </div>
                        </RadioGroup>
                        <div className='flex items-center gap-2'>
                            <Label>Profile</Label>
                            <Input
                                accept="image/*"
                                type="file"
                                onChange={changeFileHandler}
                                className="cursor-pointer"
                            />
                        </div>
                    </div>
                    {
                        loading ? <Button className="w-full my-4"> <Loader2 className='mr-2 h-4 w-4 animate-spin' /> Please wait </Button> : <Button type="submit" disabled={!otpVerified} className="w-full my-4">Signup</Button>
                    }
                    <span className='text-sm'>Already have an account? <Link to="/login" className='text-blue-600'>Login</Link></span>
                </form>
            </div>
        </div>
    )
}

export default Signup
