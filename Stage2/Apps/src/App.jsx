import React, { useState } from "react";
import {
  Box, Container, Tabs, Tab,
  AppBar, Toolbar, Typography,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import StarIcon from "@mui/icons-material/Star";
import AllNotifications from "./AllNotifications";
import PriorityNotifications from "./PriorityNotifications";

export default function App() {
  const [activeTab, setActiveTab] = useState(0);
  const [viewedIds, setViewedIds] = useState(new Set());
  function markAsViewed(id) {
 setViewedIds((prev) => new Set([...prev, id]));
  }
  return (
    <Box sx={{ bgcolor: "#f5f5f5", minHeight: "100vh" }}>
      <AppBar position="static" elevation={2}>
        <Toolbar>          <NotificationsIcon sx={{ mr: 1 }} />
 <Typography variant="h6" fontWeight={700} flexGrow={1}>Campus Notifications
          </Typography>
        </Toolbar>
      </AppBar>

      <Box sx={{ bgcolor: "white", boxShadow: 1 }}>
        <Container maxWidth="md">
          <Tabs value={activeTab} onChange={(_, val) => setActiveTab(val)}>
   <Tab label="All Notifications" icon={<NotificationsIcon fontSize="small" />} iconPosition="start" />            <Tab label="Priority Inbox" icon={<StarIcon fontSize="small" />} iconPosition="start" />
          </Tabs>
        </Container>
      </Box>

      <Container maxWidth="md" sx={{ py: 3 }}>
        {activeTab === 0 && <AllNotifications viewedIds={viewedIds} markAsViewed={markAsViewed} />}   {activeTab === 1 && <PriorityNotifications viewedIds={viewedIds} markAsViewed={markAsViewed} />}
      </Container>
    </Box>
  );
}