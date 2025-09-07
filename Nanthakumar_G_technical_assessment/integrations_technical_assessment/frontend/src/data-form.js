import { useState } from 'react';
import { loadIntegrationData } from './repositories/integration.repositories.ts';

import {
    Box,
    TextField,
    Button,
} from '@mui/material';



const endpointMapping = {
    'Notion': 'notion',
    'Airtable': 'airtable',
    'Hubspot': 'hubspot'
};

export const DataForm = ({ integrationType, credentials }) => {
    const [loadedData, setLoadedData] = useState(null);
    const endpoint = endpointMapping[integrationType];

    const handleLoad = async () => {
        try {
            const formData = new FormData();
            formData.append('credentials', JSON.stringify(credentials));
            const response = await loadIntegrationData({integrationType:endpoint, formData:formData});
            const data = response;
            const jsondata = JSON.stringify(data, null, 2);
            setLoadedData(jsondata);
        } catch (e) {
            alert(e?.response?.data?.detail);
        }
    }

    return (
        <Box display='flex' justifyContent='center' alignItems='center' flexDirection='column' width='100%'>
            <Box display='flex' flexDirection='column' width='100%'>
            <TextField
                    label="Loaded Data"
                    value={loadedData || ''}
                    multiline
                    minRows={5}
                    sx={{mt: 2}}
                    InputLabelProps={{ shrink: true }}
                    disabled={!loadedData}
            />

                <Button
                    onClick={handleLoad}
                    sx={{mt: 2}}
                    variant='contained'
                >
                    Load Data
                </Button>
                <Button
                    onClick={() => setLoadedData(null)}
                    sx={{mt: 1}}
                    variant='contained'
                >
                    Clear Data
                </Button>
            </Box>
        </Box>
    );
}
