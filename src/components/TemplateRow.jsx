import React from 'react';
import { ListItem, Box, Typography, Button } from '@mui/material';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

export default function TemplateRow({ template }) {
  return (
    <ListItem 
      sx={{ 
        bgcolor: '#fff', 
        border: '1px solid #e2e8f0', 
        borderRadius: 2, 
        mb: 1.5, 
        py: 1.5,
        px: 3, 
        display: 'flex', 
        justifyContent: 'space-between', 
        boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.02)' 
      }}
    >
      <Box sx={{ textAlign: 'left' }}>
        <Typography variant="body2" sx={{ fontWeight: 600, color: '#1e293b' }}>
          {template.title}
        </Typography>
        <Typography variant="caption" sx={{ color: '#64748b' }}>
          {template.category}
        </Typography>
      </Box>
      
      <Box display="flex" alignItems="center" gap={3}>
        <Button 
          variant="contained" 
          size="small"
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
          Use
        </Button>
        <Typography variant="caption" sx={{ color: '#94a3b8', minWidth: '60px', textAlign: 'right', fontSize: '0.8rem' }}>
          {template.usage}
        </Typography>
      </Box>
    </ListItem>
  );
}