import React, { useState } from 'react';
import { Container, Box, Typography, Button, Tabs, Tab, Grid, List } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SOWCard from '../components/SOWCard';
import TemplateRow from '../components/TemplateRow';
import { sowCardsData, templatesData } from '../data/mockData';

export default function Dashboard({ onNavigateToCreate }) {
  const [tabValue, setTabValue] = useState(0);

  return (
    <Container maxWidth="xl" sx={{ mt: 3, px: { xs: 2, md: 4 }, textAlign: 'left', width: '100%' }}>
      
      {/* Title Header Row Layout */}
      <Box 
        sx={{
          display: 'flex !important', 
          flexDirection: 'row !important',
          justifyContent: 'space-between !important', 
          alignItems: 'center !important', 
          width: '100%',
          mb: 3
        }}
      >
        <Typography 
          variant="h4" 
          component="h1" 
          sx={{ 
            fontWeight: 500, 
            color: '#0f172a', 
            letterSpacing: '-0.02em',
            textAlign: 'left'
          }}
        >
          SOW Builder
        </Typography>
        
        <Button 
          variant="contained" 
          startIcon={<AddIcon />} 
          onClick={onNavigateToCreate} 
          sx={{ 
            borderRadius: 2.5, 
            px: 2.5, 
            py: 1, 
            textTransform: 'none', 
            fontWeight: 600,
            boxShadow: 'none',
            bgcolor: '#2563eb',
            marginLeft: 'auto', 
            '&:hover': { bgcolor: '#1d4ed8', boxShadow: 'none' }
          }}
        >
          New SOW
        </Button>
      </Box>

      {/* Navigation Sub-Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: '#e2e8f0', mb: 4 }}>
        <Tabs 
          value={tabValue} 
          onChange={(e, val) => setTabValue(val)} 
          textColor="primary" 
          indicatorColor="primary" 
          sx={{ 
            '& .MuiTabs-flexContainer': { justifyContent: 'flex-start' },
            '& .MuiTab-root': { textTransform: 'none', fontWeight: 500, fontSize: '0.9rem', minWidth: 'auto', mr: 3, px: 0 },
            '& .MuiTabs-indicator': { height: '3px', borderRadius: '3px 3px 0 0' }
          }}
        >
          <Tab label="My SOWs" />
          <Tab label="In Progress (3)" />
          <Tab label="Completed (12)" />
          <Tab label="Templates" />
        </Tabs>
      </Box>

      {/* Draft Cards Grid Array */}
      <Grid container spacing={3} mb={5}>
        {sowCardsData.map((sow) => (
          <Grid item xs={12} sm={6} md={4} key={sow.id}>
            <SOWCard sow={sow} />
          </Grid>
        ))}
      </Grid>

      {/* Templates Footnotes Section Wrapper */}
      <Typography variant="body1" sx={{ fontWeight: 600, color: '#1e293b', mb: 2, fontSize: '1.1rem', textAlign: 'left' }}>
        Recent Templates
      </Typography>
      
      <List disablePadding>
        {templatesData.map((template) => (
          <TemplateRow key={template.id} template={template} />
        ))}
      </List>
    </Container>
  );
}