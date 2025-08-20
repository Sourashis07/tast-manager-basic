import React from "react";
import { Stack, TextField, MenuItem } from "@mui/material";

export default function FilterBar({ filters, setFilters, sortBy, setSortBy }) {
  const handle = (k) => (e) => setFilters(prev => ({ ...prev, [k]: e.target.value }));

  return (
    <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
      <TextField
        label="Search"
        value={filters.query}
        onChange={handle("query")}
        placeholder="Title, notes or tags…"
        fullWidth
      />
      <TextField select label="Status" value={filters.status} onChange={handle("status")} sx={{ minWidth: 160 }}>
        <MenuItem value="all">All</MenuItem>
        <MenuItem value="todo">To do</MenuItem>
        <MenuItem value="in-progress">In progress</MenuItem>
        <MenuItem value="done">Done</MenuItem>
      </TextField>
      <TextField select label="Priority" value={filters.priority} onChange={handle("priority")} sx={{ minWidth: 160 }}>
        <MenuItem value="all">All</MenuItem>
        <MenuItem value="high">High</MenuItem>
        <MenuItem value="medium">Medium</MenuItem>
        <MenuItem value="low">Low</MenuItem>
      </TextField>
      <TextField select label="Due" value={filters.due} onChange={handle("due")} sx={{ minWidth: 160 }}>
        <MenuItem value="all">Any time</MenuItem>
        <MenuItem value="overdue">Overdue</MenuItem>
        <MenuItem value="today">Today</MenuItem>
        <MenuItem value="week">This week</MenuItem>
      </TextField>
      <TextField select label="Sort by" value={sortBy} onChange={e => setSortBy(e.target.value)} sx={{ minWidth: 180 }}>
        <MenuItem value="dueDateAsc">Due date ↑</MenuItem>
        <MenuItem value="dueDateDesc">Due date ↓</MenuItem>
        <MenuItem value="priority">Priority</MenuItem>
        <MenuItem value="createdAt">Created time</MenuItem>
        <MenuItem value="status">Status</MenuItem>
      </TextField>
    </Stack>
  );
}
