import { createAsyncThunk } from "@reduxjs/toolkit";
import { signUpApi, signInApi, logoutApi, isAuthApi } from "../api/authApi";

// Async thunks
export const signUp = createAsyncThunk(
  "auth/signUp",
  async (data: any, { rejectWithValue }) => {
    try {
      const response = await signUpApi(data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const signIn = createAsyncThunk(
  "auth/signIn",
  async (data: any, { rejectWithValue }) => {
    try {
      const response = await signInApi(data);
      // const token = response.data.accessToken;
      // localStorage.setItem("token", token); // save token
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const signOut = createAsyncThunk(
  "auth/signOut",
  async (_, { rejectWithValue }) => {
    try {
      const response = await logoutApi();
      // const token = response.data.accessToken;
      // localStorage.setItem("token", token); // save token
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const checkAuth = createAsyncThunk(
  "auth/checkAuth",
  async (_, { rejectWithValue }) => {
    try {
      const response = await isAuthApi();      
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);
