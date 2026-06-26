import React, { useState, useEffect } from "react";
import {
  Box, Typography, CircularProgress, Alert,
  FormControl, InputLabel, Select, MenuItem,
  Divider, Button, Chip,
} from "@mui/material";
import NotificationCard from "./NotificationCard";
import { fetchNotifications, getTopN } from "./api";
export default function PriorityNotifications({ viewedIds, markAsViewed }) {
  const [allNotifs, setAllNotifs] = useState([]);
  const [topN, setTopN] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  async function loadNotifications() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchNotifications({ limit: 100 });
      setAllNotifs(data);
      data.forEach((n) => markAsViewed(n.ID));
    } catch (err) {
      setError("Failed to load notifications.");
    } finally {
      setLoading(false);}}
  useEffect(() => {
    loadNotifications();
  }, []);
  const priorityList = getTopN(allNotifs, topN);
  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5" fontWeight={700}>Priority Inbox</Typography>
        <Button variant="outlined" size="small" onClick={loadNotifications}>Refresh</Button>
      </Box>
      <Alert severity="info" sx={{ mb: 2 }}>
        Ranked by Type (Placement &gt; Result &gt; Event) + Recency
      </Alert>
      <Box display="flex" gap={2} mb={2} alignItems="center">
        <FormControl size="small" sx={{ minWidth: 140 }}>
          <InputLabel>Show Top</InputLabel>
          <Select value={topN} label="Show Top" onChange={(e) => setTopN(e.target.value)}>
            {[5, 10, 15, 20].map((n) => <MenuItem key={n} value={n}>Top {n}</MenuItem>)}
          </Select>
        </FormControl>
        {!loading && <Chip label={`${priorityList.length} shown`} size="small" variant="outlined" />}
      </Box>
      <Divider sx={{ mb: 2 }} />
      {loading && <Box display="flex" justifyContent="center" py={5}><CircularProgress /></Box>}
      {error && <Alert severity="error">{error}</Alert>}
      {!loading && !error && priorityList.length === 0 && <Alert severity="info">No notifications found.</Alert>}
      {!loading && !error && priorityList.map((notif, index) => (
        <Box key={notif.ID}>
          <Typography variant="caption" color="text.secondary" fontWeight={700} sx={{ ml: 1 }}>       #{index + 1}
          </Typography>
          <NotificationCard    notification={notif}
            isNew={!viewedIds.has(notif.ID)}
          />
        </Box>
      ))}
    </Box>
  );
}