import React, { useState, useEffect } from 'react';
import { Box, Button, CircularProgress } from '@mui/material';
import { authorizeHubspot, getHubspotCredentials } from '../repositories/hubspot.repositories.ts';

interface IntegrationParams {
  credentials?: any;
  type?: string;
}

interface HubspotIntegrationProps {
  user: string;
  org: string;
  integrationParams: IntegrationParams;
  setIntegrationParams: React.Dispatch<React.SetStateAction<IntegrationParams>>;
}

export const HubspotIntegration: React.FC<HubspotIntegrationProps> = ({
  user,
  org,
  integrationParams,
  setIntegrationParams
}) => {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);


  const handleConnectClick = async () => {
    try {
      setIsConnecting(true);
      const authURL = await authorizeHubspot({ userId: user, orgId: org });
  
      const newWindow = window.open(authURL, 'HubSpot Authorization', 'width=600, height=600');
  
      const checkWindowClosed = () => {
        if (newWindow?.closed) {
          handleWindowClosed();
        } else {
          setTimeout(checkWindowClosed, 500); 
        }
      };
  
      checkWindowClosed();
  
    } catch (e: any) {
      setIsConnecting(false);
      showError(e);
    }
  };

  const handleWindowClosed = async () => {
    try {
      const credentials = await getHubspotCredentials({ userId: user, orgId: org });
      if (credentials) {
        setIsConnected(true);
        setIntegrationParams(prev => ({ ...prev, credentials, type: 'Hubspot' }));
      }
      setIsConnecting(false);
    } catch (e: any) {
      setIsConnecting(false);
      alert(e?.response?.data?.detail || e.message);
    }
  };

  const showError = (e: any) => {
    alert(e?.response?.data?.detail || e.message || "Unknown error occurred");
  };

  useEffect(() => {
    setIsConnected(!!integrationParams?.credentials);
  }, [integrationParams?.credentials]);

  return (
    <Box sx={{ mt: 2 }}>
      Parameters
      <Box display='flex' alignItems='center' justifyContent='center' sx={{ mt: 2 }}>
        <Button
          variant='contained'
          onClick={isConnected ? () => {} : handleConnectClick}
          color={isConnected ? 'success' : 'primary'}
          disabled={isConnecting}
          >
            
          {isConnected ? 'Hubspot Connected' : isConnecting ? <CircularProgress size={20} /> : 'Connect to Hubspot'}
        </Button>
      </Box>
    </Box>
  );
};
