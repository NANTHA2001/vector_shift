// src/repositories/hubspot.repositories.ts

import { axiosInstance } from '../libs/axios/axiosInstance.ts';

interface HubspotParams {
  userId: string;
  orgId: string;
}

// Authorize Hubspot
export const authorizeHubspot = async ({ userId, orgId }: HubspotParams) => {
  const formData = new FormData();
  formData.append('user_id', userId);
  formData.append('org_id', orgId);

  try {
    const response = await axiosInstance.post(`/integrations/hubspot/authorize`, formData);
    return response.data;
  } catch (error: any) {
    console.error("HubSpot Authorization Error:", error.response?.data || error.message);
    throw error;
  }
};

// Get Credentials
export const getHubspotCredentials = async ({ userId, orgId }: HubspotParams) => {
  const formData = new FormData();
  formData.append('user_id', userId);
  formData.append('org_id', orgId);

  try {
    const response = await axiosInstance.post(`/integrations/hubspot/credentials`, formData);
    return response.data;
  } catch (error: any) {
    console.error("HubSpot Credentials Error:", error.response?.data || error.message);
    throw error;
  }
};
