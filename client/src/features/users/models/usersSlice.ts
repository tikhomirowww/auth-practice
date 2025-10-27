import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchUsers } from "../api";
import { deleteUser } from "../api/usersApi";

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

interface UsersState {
  users: User[];
  loading: boolean;
  error: string | null;
}

const initialState: UsersState = {
  users: [],
  loading: false,
  error: null,
};

// Async thunk to fetch users
export const getUsersAction = createAsyncThunk(
  "users/getUsers",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchUsers();
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const removeUserAction = createAsyncThunk(
  "users/removeUser",
  async (id: string, { rejectWithValue }) => {
    try {
      await deleteUser(id);
      return id; // return deleted user id
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getUsersAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUsersAction.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(getUsersAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // delete
      .addCase(removeUserAction.fulfilled, (state, action) => {
        state.users = state.users.filter((u) => u.id !== action.payload);
      })
      .addCase(removeUserAction.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  },
});

export const usersReducer = usersSlice.reducer;
