import { userActions } from "./user-slice";
import { axiosInstance } from "../../utils/axios";

export const getSignup = (user) =>  async(dispatch)=>{
    try{
        dispatch(userActions.getSignupRequest());
        const {data} = await axiosInstance.post("/v1/rent/user/signup", user);
        if (data.token) window.localStorage.setItem('homelyhub_token', data.token);
        dispatch(userActions.getSignupDetails(data.user))
    }catch(error){
       dispatch(userActions.getError(error.response.data.message))
    }
}

export const getLogin = (user) =>  async(dispatch)=>{
    try{
        dispatch(userActions.getLoginRequest());
        const {data} = await axiosInstance.post("/v1/rent/user/login", user);
        if (data.token) window.localStorage.setItem('homelyhub_token', data.token);
        dispatch(userActions.getLoginDetails(data.user))
    }catch(error){
       dispatch(userActions.getError(error.response.data.message))
    }
}

export const currentUser = () =>  async(dispatch)=>{
    try{
        dispatch(userActions.getCurrentUserRequest());
        const {data} = await axiosInstance.get("/v1/rent/user/me");
        dispatch(userActions.getCurrentUser(data.user))
    }catch(error){
       if (error?.response?.status === 401) {
           dispatch(userActions.getLogout(null))
       } else {
           dispatch(userActions.getError(error?.response?.data?.message || "Could not restore your session"))
       }
    }
}

export const updateUser = (updateUser) =>  async(dispatch)=>{
    try{
        dispatch(userActions.getUpdateUserRequest());
        const response = await axiosInstance.patch("/v1/rent/user/updateMe", updateUser);
        console.log("Update successful:", response.data)
        const {data} = await axiosInstance.get("/v1/rent/user/me");
        dispatch(userActions.getCurrentUser(data.user))
    }catch(error){
       dispatch(userActions.getError(error.response.data.message))
    }
}


export const forgotPassword = (email) => async(dispatch) =>{
    try{
        dispatch(userActions.getPasswordRequest());
        await axiosInstance.post("/v1/rent/user/forgotPassword", {email})
        dispatch(userActions.getPasswordSuccess(true))
    }catch(error){dispatch(userActions.getError(error.response.data.message))}
}

export const resetPassword = (repassword,token) => async(dispatch)=>{
    try{
        await axiosInstance.patch(`/v1/rent/user/resetPassword/${token}`, repassword)
    } catch(error){
        dispatch(userActions.getError(error.response.data.message))
    }
}


export const updatePassword = (passwords) =>  async(dispatch)=>{
    try{
        dispatch(userActions.getPasswordRequest());
        await axiosInstance.patch("/v1/rent/user/updateMyPassword",passwords);
        dispatch(userActions.getPasswordSuccess(true))
    }catch(error){
       dispatch(userActions.getError(error.response.data.message))
    }
}

export const logout =() => async(dispatch) =>{
    try{
        await axiosInstance.get("/v1/rent/user/logout");
        window.localStorage.removeItem('homelyhub_token');
        dispatch(userActions.getLogout(null))

    } catch(error){
        dispatch(userActions.getError(error.response.data.message))
    }
}
