import React, { useState } from 'react';
import { Container, Box, Typography, Button, Grid, Card, CardActionArea, Radio, FormControlLabel } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { industriesList, capabilitiesList } from '../data/mockData';

export default function CreateSOW({ onNavigateBack }) {
  // 1. Unified Schema ready for future API Submissions
  const [formData, setFormData] = useState({
    industry: 'healthcare', // Default pre-selection from layout wireframe
    capability: 'managed-support'
  });

  const handleSelectIndustry = (id) => {
    setFormData(prev => ({ ...prev, industry: id }));
  };

  const handleSelectCapability = (id) => {
    setFormData(prev => ({ ...prev, capability: id }));
  };

  // 2. Future Live Server API Push Action Link Hook
  const handleSubmitSOW = async () => {
    console.log("Ready to push payload to live API endpoints: ", formData);
    /* try {
      const response = await fetch('https://api.yourdomain.com/v1/sows', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const result = await response.json();
      onNavigateBack(); // return to dashboard
    } catch(err) { console.error(err); }
    */
    alert(`Payload staging saved successfully to state. Industry: ${formData.industry}, Service: ${formData.capability}`);
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4, pb: 8, textAlign: 'left' }}>
      {/* Title Header Section */}
      <Typography variant="h5" sx={{ fontWeight: 600, color: '#0f172a', mb: 0.5 }}>
        Select Industry & Capability
      </Typography>
      <Typography variant="body2" sx={{ color: '#64748b', mb: 4 }}>
        Choose the client's primary industry, then the capability you're scoping.
      </Typography>

      {/* BLOCK 1: Industry Selector Cards Grid */}
      <Typography variant="caption" sx={{ fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', display: 'block', mb: 2 }}>
        Industry
      </Typography>
      
      <Grid container spacing={2} mb={5}>
        {industriesList.map((item) => {
          const isSelected = formData.industry === item.id;
          return (
            <Grid item xs={12} sm={6} md={3} key={item.id}>
              <Card 
                variant="outlined" 
                sx={{ 
                  borderRadius: 2.5,
                  borderColor: isSelected ? '#2563eb' : '#e2e8f0',
                  borderWidth: isSelected ? '2px' : '1px',
                  bgcolor: isSelected ? '#eff6ff' : '#fff',
                  position: 'relative',
                  boxShadow: 'none'
                }}
              >
                {isSelected && (
                  <CheckCircleIcon sx={{ position: 'absolute', top: 12, right: 12, fontSize: 18, color: '#2563eb', zIndex: 3 }} />
                )}
                <CardActionArea onClick={() => handleSelectIndustry(item.id)} sx={{ p: 2.5, pt: 3 }}>
                  <Typography variant="h5" component="div" sx={{ mb: 1, filter: isSelected ? 'none' : 'grayscale(1)' }}>
                    {item.icon}
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: isSelected ? '#1e40af' : '#334155' }}>
                    {item.label}
                  </Typography>
                </CardActionArea>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* BLOCK 2: Capability Horizontal Action Picker */}
      <Typography variant="caption" sx={{ fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', display: 'block', mb: 2 }}>
        Capability
      </Typography>

      <Grid container spacing={2} mb={6}>
        {capabilitiesList.map((cap) => {
          const isSelected = formData.capability === cap.id;
          return (
            <Grid item xs={12} md={6} key={cap.id}>
              <Card 
                variant="outlined" 
                onClick={() => handleSelectCapability(cap.id)}
                sx={{ 
                  borderRadius: 2,
                  borderColor: isSelected ? '#2563eb' : '#e2e8f0',
                  borderWidth: isSelected ? '1px' : '1px',
                  bgcolor: isSelected ? '#eff6ff' : '#fff',
                  cursor: 'pointer',
                  boxShadow: 'none',
                  px: 2, py: 1
                }}
              >
                <Box display="flex" justifyContent="space-between" alignItems="center" width="100%">
                  <FormControlLabel
                    value={cap.id}
                    control={<Radio checked={isSelected} size="small" sx={{ color: isSelected ? '#2563eb' : '#cbd5e1' }} />}
                    label={
                      <Typography variant="body2" sx={{ fontWeight: 500, color: isSelected ? '#1e40af' : '#334155' }}>
                        {cap.label}
                      </Typography>
                    }
                    sx={{ pointerEvents: 'none', m: 0 }}
                  />
                  {cap.text && (
                    <Typography variant="caption" sx={{ color: '#2563eb', fontWeight: 600, pr: 1 }}>
                      {cap.text}
                    </Typography>
                  )}
                </Box>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* Wizard Footer Controls Alignment Action Row */}
      <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ borderTop: '1px solid #e2e8f0', pt: 3 }}>
        <Button 
          variant="outlined" 
          startIcon={<ArrowBackIcon />}
          onClick={onNavigateBack}
          sx={{ borderRadius: 2, textTransform: 'none', px: 3, py: 1, color: '#334155', borderColor: '#cbd5e1', fontWeight: 600 }}
        >
          Back
        </Button>
        <Button 
          variant="contained" 
          endIcon={<ArrowForwardIcon />}
          onClick={handleSubmitSOW}
          sx={{ borderRadius: 2, textTransform: 'none', px: 3, py: 1, bgcolor: '#2563eb', fontWeight: 600, boxShadow: 'none', '&:hover': { bgcolor: '#1d4ed8' } }}
        >
          Next
        </Button>
      </Box>
    </Container>
  );
}