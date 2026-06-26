import React from "react";
import { Card, CardContent, Typography, Chip, Box } from "@mui/material";
const TYPE_COLORS = {
  Placement: "success",
  Result: "primary",
  Event: "warning",
};
export default function NotificationCard({ notification, isNew }) {
  const { Type, Message, Timestamp, ID, score } = notification;
  return (
    <Card
      variant="outlined"
      sx={{
        mb: 1.5,
        borderLeft: "4px solid",
        borderLeftColor:
          Type === "Placement" ? "success.main"
          : Type === "Result" ? "primary.main"
    : "warning.main",
        backgroundColor: isNew ? "#f0f7ff" : "white",
        "&:hover": { boxShadow: 2 },
      }}>
      <CardContent sx={{ py: 1.5, "&:last-child": { pb: 1.5 } }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={0.5}>
          <Box display="flex" gap={1}>   <Chip label={Type} color={TYPE_COLORS[Type] || "default"} size="small" />
            {isNew && <Chip label="NEW" color="error" size="small" variant="outlined" />}
          </Box>
          <Typography variant="caption" color="text.secondary">
            {Timestamp}
          </Typography>
        </Box>
        <Typography variant="body1" fontWeight={isNew ? 600 : 400} mt={0.5}>
          {Message}
 </Typography>
        {score !== undefined && (
          <Typography variant="caption" color="text.disabled">
            Score: {score.toFixed(4)}
   </Typography>
        )}
        <Typography variant="caption" color="text.disabled" display="block">
   ID: {ID}
        </Typography>
      </CardContent>
    </Card>
  );
}