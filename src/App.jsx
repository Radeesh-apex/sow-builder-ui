import React, { useState } from 'react';
import { Box, AppBar, Toolbar, Typography } from '@mui/material';
import Dashboard from './views/Dashboard';
import CreateSOW from './views/CreateSOW';
import StepperNav from './components/StepperNav';

export default function App() {
  // Navigation state manager: 'dashboard' mounts the main view, 'create-sow' mounts the setup wizard
  const [currentView, setCurrentView] = useState('dashboard');

  return (
    <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh', pb: 6, width: '100%' }}>
      
      {/* Dynamic Header Navbar Layout Context */}
      <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: '1px solid #e2e8f0', bgcolor: '#fff' }}>
        <Toolbar variant="dense" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          
          {/* Breadcrumb Navigation Text */}
          <Typography variant="body2" color="text.secondary" sx={{ minWidth: '200px' }}>
            <span 
              onClick={() => setCurrentView('dashboard')} 
              style={{ color: '#1976d2', fontWeight: 500, cursor: 'pointer' }}
            >
              SOW Builder
            </span>
            {currentView === 'create-sow' ? ' / New SOW' : ' / Dashboard'}
          </Typography>
          
          {/* Stepper tracks progress inside the wizard flow (only displays during creation) */}
          {currentView === 'create-sow' && <StepperNav currentStep={2} />}
          
          {/* Flex spacing balancing spacer node */}
          <Box sx={{ minWidth: '200px', display: { xs: 'none', md: 'block' } }} />
        </Toolbar>
      </AppBar>

      {/* Screen Render Toggle Wrapper */}
      {currentView === 'dashboard' ? (
        <Dashboard onNavigateToCreate={() => setCurrentView('create-sow')} />
      ) : (
        <CreateSOW onNavigateBack={() => setCurrentView('dashboard')} />
      )}
      
    </Box>
  );
}