import api from "./api";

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
}

export interface CreateYouthProfileData {
  firstName: string;
  lastName: string;
  phone?: string;
  gender?: string;
  educationalLevel?: string;
  laborAvailability?: string;
  location?: string;
  categories: string[];
  storytelling?: string;
}

export interface UpdateYouthProfileData
  extends Partial<CreateYouthProfileData> {}

export interface YouthSearchFilters {
  categories?: string[];
  location?: string;
  educationalLevel?: string;
  laborAvailability?: string;
}

class YouthService {
  async getProfiles(filters?: YouthSearchFilters): Promise<YouthProfile[]> {
    const params = new URLSearchParams();
    if (filters?.categories) {
      filters.categories.forEach((cat) => params.append("categories", cat));
    }
    if (filters?.location) params.append("location", filters.location);
    if (filters?.educationalLevel)
      params.append("educationalLevel", filters.educationalLevel);
    if (filters?.laborAvailability)
      params.append("laborAvailability", filters.laborAvailability);

    const response = await api.get(`/youth/profiles?${params.toString()}`);
    return response.data;
  }

  async getProfile(id: string): Promise<YouthProfile> {
    const response = await api.get(`/youth/profiles/${id}`);
    return response.data;
  }

  async createProfile(data: CreateYouthProfileData): Promise<YouthProfile> {
    const response = await api.post("/youth/profiles", data);
    return response.data;
  }

  async updateProfile(
    id: string,
    data: UpdateYouthProfileData
  ): Promise<YouthProfile> {
    const response = await api.patch(`/youth/profiles/${id}`, data);
    return response.data;
  }

  async deleteProfile(id: string): Promise<void> {
    await api.delete(`/youth/profiles/${id}`);
  }

  async uploadCV(id: string, file: File): Promise<{ cvUrl: string }> {
    const formData = new FormData();
    formData.append("cv", file);

    const response = await api.post(`/youth/profiles/${id}/cv`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  }
}

export default new YouthService();
