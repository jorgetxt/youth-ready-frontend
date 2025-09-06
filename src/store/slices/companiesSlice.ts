import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import companyService, {
  CompanyProfile,
  CreateCompanyProfileData,
  UpdateCompanyProfileData,
} from "../../services/companyService";

export interface CompanyProfile {
  id: string;
  userId: string;
  companyName: string;
  industry?: string;
  description?: string;
  website?: string;
  phone?: string;
  location?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  user: {
    id: string;
    email: string;
  };
}

export interface CompaniesState {
  profiles: CompanyProfile[];
  currentProfile: CompanyProfile | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: CompaniesState = {
  profiles: [],
  currentProfile: null,
  isLoading: false,
  error: null,
};

// Thunks
export const fetchCompanyProfiles = createAsyncThunk(
  "companies/fetchProfiles",
  async (_, { rejectWithValue }) => {
    try {
      return await companyService.getProfiles();
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Error al obtener perfiles de empresas"
      );
    }
  }
);

export const createCompanyProfile = createAsyncThunk(
  "companies/createProfile",
  async (profileData: CreateCompanyProfileData, { rejectWithValue }) => {
    try {
      return await companyService.createProfile(profileData);
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Error al crear perfil de empresa"
      );
    }
  }
);

export const updateCompanyProfile = createAsyncThunk(
  "companies/updateProfile",
  async (
    { id, data }: { id: string; data: UpdateCompanyProfileData },
    { rejectWithValue }
  ) => {
    try {
      return await companyService.updateProfile(id, data);
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Error al actualizar perfil de empresa"
      );
    }
  }
);

const companiesSlice = createSlice({
  name: "companies",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setCurrentProfile: (
      state,
      action: PayloadAction<CompanyProfile | null>
    ) => {
      state.currentProfile = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch profiles
      .addCase(fetchCompanyProfiles.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCompanyProfiles.fulfilled, (state, action) => {
        state.isLoading = false;
        state.profiles = action.payload;
        state.error = null;
      })
      .addCase(fetchCompanyProfiles.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Create profile
      .addCase(createCompanyProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createCompanyProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.profiles.push(action.payload);
        state.currentProfile = action.payload;
        state.error = null;
      })
      .addCase(createCompanyProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Update profile
      .addCase(updateCompanyProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateCompanyProfile.fulfilled, (state, action) => {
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
      .addCase(updateCompanyProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError, setCurrentProfile } = companiesSlice.actions;
export default companiesSlice.reducer;
