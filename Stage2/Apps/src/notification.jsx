import React, { useState, useEffect } from "react";
import {
  Box, Typography, CircularProgress, Alert,
  FormControl, InputLabel, Select, MenuItem,
  Pagination, Divider, Button,
} from "@mui/material";
import NotificationCard from "./NotificationCard";
import { fetchNotifications } from "./api";
const TYPES = ["All", "Placement", "Result", "Event"];
export default function AllNotifications({ viewedIds, markAsViewed }) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterType, setFilterType] = useState("All");
  const [page, setPage] = useState(1);
  async function loadNotifications() {
    setLoading(true);
    setError(null);
    try {
      const params = {
        limit: 5,
        page,     ...(filterType !== "All" && { notification_type: filterType }),
      };const data = await fetchNotifications(params);
      setNotifications(data);
      data.forEach((n) => markAsViewed(n.ID));
    } catch (err) {
      setError("Failed to load notifications.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadNotifications();
  }, [page, filterType]);

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5" fontWeight={700}>All Notifications</Typography>
        <Button variant="outlined" size="small" onClick={loadNotifications}>Refresh</Button>
      </Box>

      <Box display="flex" gap={2} mb={2}> <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>Type</InputLabel>
          <Select
            value={filterType}    label="Type"
            onChange={(e) => { setFilterType(e.target.value); setPage(1); }}
          >
            {TYPES.map((t) => <MenuItem key={t} value={t}>{t}</MenuItem>)}
          </Select>
        </FormControl>
      </Box>
      <Divider sx={{ mb: 2 }} />
      {loading && <Box display="flex" justifyContent="center" py={5}><CircularProgress /></Box>}
      {error && <Alert severity="error">{error}</Alert>}
      {!loading && !error && notifications.length === 0 && <Alert severity="info">No notifications found.</Alert>}

      {!loading && !error && notifications.map((notif) => (
        <NotificationCard
          key={notif.ID}     notification={notif}
          isNew={!viewedIds.has(notif.ID)}
        />
      ))}

      {!loading && !error && (
        <Box display="flex" justifyContent="center" mt={3}>   <Pagination count={10} page={page} onChange={(_, val) => setPage(val)} color="primary" />
 </Box>
      )}
    </Box>
  );
}