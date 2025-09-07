import { axiosInstance } from '../libs/axios/axiosInstance.ts';

interface LoadIntegrationParams {
  integrationType: string;
  formData: Record<string, any>;
}

export const loadIntegrationData = async ({ integrationType, formData }: LoadIntegrationParams) => {

  try {
    const response = await axiosInstance.post(
      `/integrations/${integrationType}/load`,
      formData
    );
    return response.data;
  } catch (error: any) {
    console.error("Loading Integration Error:", error.response?.data || error.message);
    throw error;
  }
};
