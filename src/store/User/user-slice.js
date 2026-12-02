import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name: "user",
    initialState:{
        isAuthenticated:false,
        loading:false,
        hasCheckedAuth:false,
        user:null,
        errors:null,
        success:false
    },
    reducers:{
        getSignupRequest(state){
            state.loading = true;
        },
        getSignupDetails(state,action){
            state.user = action.payload;
            state.isAuthenticated= true;
            state.loading=false
            state.hasCheckedAuth=true
        },
        getLoginRequest(state){
            state.loading = true
        },
        getLoginDetails(state,action){
            state.user = action.payload;
            state.isAuthenticated= true;
            state.loading = false
            state.hasCheckedAuth=true
        },
        getCurrentUserRequest(state){
            state.loading = true;
        },
        getUpdateUserRequest(state){
            state.loading = true
        },
        getCurrentUser(state,action){
            state.user = action.payload;
            state.isAuthenticated = true;
            state.loading = false;
            state.hasCheckedAuth = true;
        },
        getLogoutRequest(state){
            state.loading = true;
        },
        getLogout(state,action){
            state.user = action.payload;
            state.isAuthenticated= false;
            state.loading= false;
            state.hasCheckedAuth = true;
        },
        getError(state,action){
            state.errors = action.payload;
            state.loading = false;
            state.hasCheckedAuth = true;
        },
        getPasswordRequest(state){
            state.loading = true;
        },
        getPasswordSuccess(state,action){
            state.success = action.payload;
            state.errors= null;
            state.loading = false;
        },
        clearErrors(state){
            state.errors=null
        }
    }
})
export const userActions= userSlice.actions;
export default userSlice;