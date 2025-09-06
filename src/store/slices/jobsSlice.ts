import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import jobService, {
  JobPost,
  CreateJobPostData,
  UpdateJobPostData,
  JobSearchFilters,
} from "../../services/jobService";

export interface JobPost {
  id: string;
  companyId: string;
  title: string;
  description: string;
  requirements?: string;
  location: string;
  jobType: "FULL_TIME" | "PART_TIME" | "INTERNSHIP" | "FREELANCE" | "TEMPORARY";
  categories: string[];
  salary?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  company: {
    id: string;
    companyName: string;
    industry?: string;
    location?: string;
    user: {
      id: string;
      email: string;
    };
  };
}

export interface JobsState {
  jobs: JobPost[];
  currentJob: JobPost | null;
  isLoading: boolean;
  error: string | null;
  filters: {
    categories: string[];
    location: string;
    jobType: string;
    searchTerm: string;
  };
}

const initialState: JobsState = {
  jobs: [],
  currentJob: null,
  isLoading: false,
  error: null,
  filters: {
    categories: [],
    location: "",
    jobType: "",
    searchTerm: "",
  },
};

// Thunks
export const fetchJobs = createAsyncThunk(
  "jobs/fetchJobs",
  async (_, { rejectWithValue }) => {
    try {
      return await jobService.getJobs();
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Error al obtener ofertas de empleo"
      );
    }
  }
);

export const searchJobs = createAsyncThunk(
  "jobs/searchJobs",
  async (filters: JobSearchFilters, { rejectWithValue }) => {
    try {
      return await jobService.getJobs(filters);
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Error al buscar empleos"
      );
    }
  }
);

export const createJobPost = createAsyncThunk(
  "jobs/createJob",
  async (jobData: CreateJobPostData, { rejectWithValue }) => {
    try {
      return await jobService.createJob(jobData);
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Error al crear oferta de empleo"
      );
    }
  }
);

export const updateJobPost = createAsyncThunk(
  "jobs/updateJob",
  async (
    { id, data }: { id: string; data: UpdateJobPostData },
    { rejectWithValue }
  ) => {
    try {
      return await jobService.updateJob(id, data);
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Error al actualizar oferta de empleo"
      );
    }
  }
);

const jobsSlice = createSlice({
  name: "jobs",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setCurrentJob: (state, action: PayloadAction<JobPost | null>) => {
      state.currentJob = action.payload;
    },
    setFilters: (
      state,
      action: PayloadAction<Partial<JobsState["filters"]>>
    ) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = {
        categories: [],
        location: "",
        jobType: "",
        searchTerm: "",
      };
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch jobs
      .addCase(fetchJobs.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.isLoading = false;
        state.jobs = action.payload;
        state.error = null;
      })
      .addCase(fetchJobs.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Search jobs
      .addCase(searchJobs.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(searchJobs.fulfilled, (state, action) => {
        state.isLoading = false;
        state.jobs = action.payload;
        state.error = null;
      })
      .addCase(searchJobs.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Create job
      .addCase(createJobPost.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createJobPost.fulfilled, (state, action) => {
        state.isLoading = false;
        state.jobs.push(action.payload);
        state.currentJob = action.payload;
        state.error = null;
      })
      .addCase(createJobPost.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Update job
      .addCase(updateJobPost.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateJobPost.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.jobs.findIndex(
          (job) => job.id === action.payload.id
        );
        if (index !== -1) {
          state.jobs[index] = action.payload;
        }
        if (state.currentJob?.id === action.payload.id) {
          state.currentJob = action.payload;
        }
        state.error = null;
      })
      .addCase(updateJobPost.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError, setCurrentJob, setFilters, clearFilters } =
  jobsSlice.actions;
export default jobsSlice.reducer;
