import React, { useState } from 'react';
import { Box, Tab, Tabs, Typography, Paper } from '@mui/material';
import { TrafficRounded, CameraAltRounded, QueryStatsRounded } from '@mui/icons-material';

function TabPanel({ children, value, index }) {
  return (
    <div role="tabpanel" hidden={value !== index}>
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

export default function Dashboard() {
  const [tab, setTab] = useState(0);

  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      <Paper elevation={2}>
        <Tabs 
          value={tab} 
          onChange={(e, newValue) => setTab(newValue)}
          centered
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab icon={<TrafficRounded />} label="Live Traffic" />
          <Tab icon={<CameraAltRounded />} label="Camera Feed" />
          <Tab icon={<QueryStatsRounded />} label="Analytics" />
        </Tabs>

        <TabPanel value={tab} index={0}>
          <Box sx={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Typography variant="h6" color="text.secondary">
              Live Traffic Map will appear here
            </Typography>
          </Box>
        </TabPanel>

        <TabPanel value={tab} index={1}>
          <Box sx={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Typography variant="h6" color="text.secondary">
              Camera Feed will appear here
            </Typography>
          </Box>
        </TabPanel>

        <TabPanel value={tab} index={2}>
          <Box sx={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Typography variant="h6" color="text.secondary">
              Traffic Analytics will appear here
            </Typography>
          </Box>
        </TabPanel>
      </Paper>
    </Box>
  );
}