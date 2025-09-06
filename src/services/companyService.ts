import api from "./api";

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
}

export interface CreateCompanyProfileData {
  companyName: string;
  industry?: string;
  description?: string;
  website?: string;
  phone?: string;
  location?: string;
}

export interface UpdateCompanyProfileData
  extends Partial<CreateCompanyProfileData> {}

export interface CompanySearchFilters {
  industry?: string;
  location?: string;
}

class CompanyService {
  async getProfiles(filters?: CompanySearchFilters): Promise<CompanyProfile[]> {
    const params = new URLSearchParams();
    if (filters?.industry) params.append("industry", filters.industry);
    if (filters?.location) params.append("location", filters.location);

    const response = await api.get(`/companies/profiles?${params.toString()}`);
    return response.data;
  }

  async getProfile(id: string): Promise<CompanyProfile> {
    const response = await api.get(`/companies/profiles/${id}`);
    return response.data;
  }

  async createProfile(data: CreateCompanyProfileData): Promise<CompanyProfile> {
    const response = await api.post("/companies/profiles", data);
    return response.data;
  }

  async updateProfile(
    id: string,
    data: UpdateCompanyProfileData
  ): Promise<CompanyProfile> {
    const response = await api.patch(`/companies/profiles/${id}`, data);
    return response.data;
  }

  async deleteProfile(id: string): Promise<void> {
    await api.delete(`/companies/profiles/${id}`);
  }
}

export default new CompanyService();
