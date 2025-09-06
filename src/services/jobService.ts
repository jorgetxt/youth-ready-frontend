import api from "./api";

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
}

export interface CreateJobPostData {
  title: string;
  description: string;
  requirements?: string;
  location: string;
  jobType: string;
  categories: string[];
  salary?: string;
}

export interface UpdateJobPostData extends Partial<CreateJobPostData> {}

export interface JobSearchFilters {
  categories?: string[];
  location?: string;
  jobType?: string;
  searchTerm?: string;
}

class JobService {
  async getJobs(filters?: JobSearchFilters): Promise<JobPost[]> {
    const params = new URLSearchParams();
    if (filters?.categories) {
      filters.categories.forEach((cat) => params.append("categories", cat));
    }
    if (filters?.location) params.append("location", filters.location);
    if (filters?.jobType) params.append("jobType", filters.jobType);
    if (filters?.searchTerm) params.append("searchTerm", filters.searchTerm);

    const url = `/jobs?${params.toString()}`;
    console.log("🚀 JobService - Filtros enviados:", filters);
    console.log("🔗 JobService - URL construida:", url);
    console.log("🔗 JobService - Parámetros de URL:", params.toString());

    const response = await api.get(url);
    console.log("✅ JobService - Respuesta recibida:", response.data);
    return response.data;
  }

  async getJob(id: string): Promise<JobPost> {
    const response = await api.get(`/jobs/${id}`);
    return response.data;
  }

  async createJob(data: CreateJobPostData): Promise<JobPost> {
    const response = await api.post("/jobs", data);
    return response.data;
  }

  async updateJob(id: string, data: UpdateJobPostData): Promise<JobPost> {
    const response = await api.patch(`/jobs/${id}`, data);
    return response.data;
  }

  async deleteJob(id: string): Promise<void> {
    await api.delete(`/jobs/${id}`);
  }

  async applyToJob(jobId: string, coverLetter?: string): Promise<void> {
    await api.post(`/jobs/${jobId}/apply`, { coverLetter });
  }
}

export default new JobService();
