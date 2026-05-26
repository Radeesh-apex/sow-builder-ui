import React from 'react';
import { Card, CardContent, CardActions, Box, Typography, Chip, Button } from '@mui/material';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

export default function SOWCard({ sow }) {
  const isDraft = sow.status.toLowerCase() === 'draft';
  const badgeBg = isDraft ? '#eab308' : '#2563eb';

  return (
    <Card 
      variant="outlined" 
      sx={{ 
        borderRadius: 3, 
        borderColor: '#e2e8f0',
        bgcolor: '#ffffff',
        boxShadow: '0 4px 12px -2px rgb(0 0 0 / 0.03)', 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'space-between',
        p: 0.5
      }}
    >
      <CardContent sx={{ pb: 1, pt: 2.5, textAlign: 'left' }}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={1}>
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#1e293b', lineHeight: 1.2 }}>
              {sow.company}
            </Typography>
            <Typography variant="caption" sx={{ color: '#64748b', display: 'block', mt: 0.5 }}>
              {sow.vertical}
            </Typography>
          </Box>
          <Chip 
            label={sow.status} 
            size="small" 
            sx={{ 
              fontWeight: 600, 
              borderRadius: 2, 
              px: 0.5, 
              fontSize: '0.75rem',
              bgcolor: badgeBg,
              color: '#ffffff'
            }} 
          />
        </Box>
        
        <Box sx={{ width: '100%', height: '1px', bgcolor: '#f1f5f9', my: 2 }} />
        
        <Typography variant="body2" sx={{ fontWeight: 600, color: '#334155' }}>
          {sow.title}
        </Typography>
        <Typography variant="caption" sx={{ color: '#64748b' }}>
          {sow.type}
        </Typography>
      </CardContent>

      <CardActions sx={{ display: 'flex', justifyContent: 'space-between', px: 2, pb: 2, pt: 1 }}>
        <Typography variant="caption" sx={{ color: '#94a3b8', fontSize: '0.75rem' }}>
          {sow.updated}
        </Typography>
        <Button 
          size="small" 
          variant="contained" 
          endIcon={<OpenInNewIcon sx={{ fontSize: '12px !important' }} />}
          sx={{ 
            borderRadius: 2, 
            textTransform: 'none', 
            fontSize: '0.8rem',
            px: 2,
            bgcolor: '#dbeafe', 
            color: '#1e40af',
            boxShadow: 'none',
            '&:hover': { bgcolor: '#bfdbfe', boxShadow: 'none' } 
          }}
        >
          Open
        </Button>
      </CardActions>
    </Card>
  );
}