import axios from "axios";

const TOKEN = "";//cant get the token

const api = axios.create({
  baseURL: "http://4.224.186.213/evaluation-service",
  headers: {
    Authorization: `Bearer ${TOKEN}`,
  },
});

export async function fetchNotifications({ limit, page, notification_type } = {}) {
  const params = {};
  if (limit) params.limit = limit;
  if (page) params.page = page;
  if (notification_type) params.notification_type = notification_type;
  const response = await api.get("/notifications", { params });
  return response.data.notifications || [];}
const WEIGHTS = { Placement: 30, Result: 20, Event: 10 };
export function calculateScore(notification) {
  const typeScore = WEIGHTS[notification.Type] || 0;
  const dt = new Date(notification.Timestamp.replace(" ", "T"));
  const recency = dt.getTime() / 1_000_000_000_000;
  return typeScore + recency;}
export function getTopN(notifications, n = 10) {
  return [...notifications]
    .map((n) => ({ ...n, score: calculateScore(n) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, n);
}