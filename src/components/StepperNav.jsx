import React from 'react';
import { Box, Typography } from '@mui/material';

const steps = ['Context', 'Industry', 'Services', 'Configure', 'Review'];

export default function StepperNav({ currentStep = 2 }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', gap: 0.5, py: 1, position: 'relative' }}>
      {steps.map((step, index) => {
        const stepNum = index + 1;
        const isActive = stepNum === currentStep;
        const isCompleted = stepNum < currentStep;

        return (
          <Box key={step} sx={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
            {/* Step Circle Pin */}
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 2, px: 4 }}>
              <Box 
                sx={{
                  width: 22, height: 22, borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.75rem', fontWeight: 700,
                  bgcolor: isActive || isCompleted ? '#2563eb' : '#fff',
                  color: isActive || isCompleted ? '#fff' : '#94a3b8',
                  border: isCompleted || isActive ? 'none' : '2px solid #cbd5e1'
                }}
              >
                {stepNum}
              </Box>
              <Typography sx={{ fontSize: '0.7rem', fontWeight: isActive ? 600 : 400, color: isActive ? '#2563eb' : '#64748b', mt: 0.5 }}>
                {step}
              </Typography>
            </Box>

            {/* Connecting Track Line */}
            {index < steps.length - 1 && (
              <Box 
                sx={{
                  position: 'absolute', top: 11, left: '60%', width: '80%', height: '2px',
                  bgcolor: isCompleted ? '#2563eb' : '#e2e8f0', zIndex: 1
                }} 
              />
            )}
          </Box>
        );
      })}
    </Box>
  );
}