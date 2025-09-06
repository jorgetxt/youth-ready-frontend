import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import youthService, {
  YouthProfile,
  CreateYouthProfileData,
  UpdateYouthProfileData,
} from "../../services/youthService";

export interface YouthProfile {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  phone?: string;
  gender?: "MALE" | "FEMALE" | "OTHER" | "PREFER_NOT_TO_SAY";
  educationalLevel?:
    | "PRIMARY"
    | "SECONDARY"
    | "TECHNICAL"
    | "UNIVERSITY"
    | "POSTGRADUATE";
  laborAvailability?:
    | "FULL_TIME"
    | "PART_TIME"
    | "INTERNSHIP"
    | "FREELANCE"
    | "AVAILABLE_NOW";
  location?: string;
  categories: string[];
  storytelling?: string;
  cvUrl?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  user: {
    id: string;
    email: string;
  };
}

export interface YouthState {
  profiles: YouthProfile[];
  currentProfile: YouthProfile | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: YouthState = {
  profiles: [],
  currentProfile: null,
  isLoading: false,
  error: null,
};

// Thunks
export const fetchYouthProfiles = createAsyncThunk(
  "youth/fetchProfiles",
  async (_, { rejectWithValue }) => {
    try {
      return await youthService.getProfiles();
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Error al obtener perfiles"
      );
    }
  }
);

export const createYouthProfile = createAsyncThunk(
  "youth/createProfile",
  async (profileData: CreateYouthProfileData, { rejectWithValue }) => {
    try {
      return await youthService.createProfile(profileData);
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Error al crear perfil"
      );
    }
  }
);

export const updateYouthProfile = createAsyncThunk(
  "youth/updateProfile",
  async (
    { id, data }: { id: string; data: UpdateYouthProfileData },
    { rejectWithValue }
  ) => {
    try {
      return await youthService.updateProfile(id, data);
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Error al actualizar perfil"
      );
    }
  }
);

const youthSlice = createSlice({
  name: "youth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setCurrentProfile: (state, action: PayloadAction<YouthProfile | null>) => {
      state.currentProfile = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch profiles
      .addCase(fetchYouthProfiles.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchYouthProfiles.fulfilled, (state, action) => {
        state.isLoading = false;
        state.profiles = action.payload;
        state.error = null;
      })
      .addCase(fetchYouthProfiles.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Create profile
      .addCase(createYouthProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createYouthProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.profiles.push(action.payload);
        state.currentProfile = action.payload;
        state.error = null;
      })
      .addCase(createYouthProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Update profile
      .addCase(updateYouthProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateYouthProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.profiles.findIndex(
          (profile) => profile.id === action.payload.id
        );
        if (index !== -1) {
          state.profiles[index] = action.payload;
        }
        if (state.currentProfile?.id === action.payload.id) {
          state.currentProfile = action.payload;
        }
        state.error = null;
      })
      .addCase(updateYouthProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError, setCurrentProfile } = youthSlice.actions;
export default youthSlice.reducer;
