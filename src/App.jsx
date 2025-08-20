import React, { useMemo, useState } from "react";
import {
  CssBaseline, Container, AppBar, Toolbar, Typography, IconButton, Box, Stack, Paper
} from "@mui/material";
import TaskForm from "./components/TaskForm";
import FilterBar from "./components/FilterBar";
import TaskList from "./components/TaskList";
import { TasksProvider, useTasks } from "./context/TasksContext";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { createTheme, ThemeProvider } from "@mui/material/styles";

function Content() {
  const { tasks } = useTasks();

  const [filters, setFilters] = useState({ query: "", status: "all", priority: "all", due: "all" });
  const [sortBy, setSortBy] = useState("dueDateAsc");

  const filtered = useMemo(() => {
    const norm = (s) => (s || "").toLowerCase();
    const today = new Date(); const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const endOfWeek = new Date(startOfToday); endOfWeek.setDate(endOfWeek.getDate() + 7);

    return tasks
      .filter(t => {
        // search query over title, notes, tags
        const q = norm(filters.query);
        const hay = `${norm(t.title)} ${norm(t.notes)} ${t.tags.map(norm).join(" ")}`;
        if (q && !hay.includes(q)) return false;

        if (filters.status !== "all" && t.status !== filters.status) return false;
        if (filters.priority !== "all" && t.priority !== filters.priority) return false;

        if (filters.due !== "all") {
          const hasDate = !!t.dueDate;
          if (!hasDate) return false;
          const d = new Date(t.dueDate + "T00:00:00");
          if (filters.due === "overdue" && !(d < startOfToday)) return false;
          if (filters.due === "today" && !(d.getTime() === startOfToday.getTime())) return false;
          if (filters.due === "week" && !(d >= startOfToday && d <= endOfWeek)) return false;
        }

        return true;
      });
  }, [tasks, filters]);

  const sorted = useMemo(() => {
    const byPriority = { high: 3, medium: 2, low: 1 };
    const copy = [...filtered];
    switch (sortBy) {
      case "dueDateAsc":
        return copy.sort((a, b) => (a.dueDate ? new Date(a.dueDate) : Infinity) - (b.dueDate ? new Date(b.dueDate) : Infinity));
      case "dueDateDesc":
        return copy.sort((a, b) => (b.dueDate ? new Date(b.dueDate) : -Infinity) - (a.dueDate ? new Date(a.dueDate) : -Infinity));
      case "priority":
        return copy.sort((a, b) => byPriority[b.priority] - byPriority[a.priority]);
      case "createdAt":
        return copy.sort((a, b) => b.createdAt - a.createdAt);
      case "status":
        return copy.sort((a, b) => a.status.localeCompare(b.status));
      default:
        return copy;
    }
  }, [filtered, sortBy]);

  return (
    <Box sx={{ display: "flex", height: "calc(100vh - 64px)" }}>

      {/* Sidebar (Task Form) */}
      <Paper
        sx={{
          p: 2,
          borderRadius: 0,
          width: 380,
          flexShrink: 0,
          height: "100vh",          // full screen height
          display: "flex",
          flexDirection: "column",
          boxShadow: 3,
        }}
      >
        <Typography variant="h6" sx={{ mb: 2, }}>
          Add Task
        </Typography>
        <TaskForm />
      </Paper>

      {/* Main Content (Filters + Task List) */}
      <Box sx={{ flex: 1, p: 3, overflowY: "auto" }}>
        <Paper sx={{ p: 2, borderRadius: 2, boxShadow: 2 }}>
          <Stack spacing={2}>
            <FilterBar
              filters={filters}
              setFilters={setFilters}
              sortBy={sortBy}
              setSortBy={setSortBy}
            />
            <TaskList tasks={sorted} />
          </Stack>
        </Paper>
      </Box>
    </Box>
  );
}

export default function App() {
  const [dark, setDark] = useState(true);

  const theme = useMemo(() => createTheme({
    palette: { mode: dark ? "dark" : "light" },
    shape: { borderRadius: 16 },
  }), [dark]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar position="sticky" color="primary" enableColorOnDark>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>Task Manager</Typography>
          <IconButton color="inherit" onClick={() => setDark(d => !d)} aria-label="toggle theme">
            {dark ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
        </Toolbar>
      </AppBar>
      <Box sx={{ minHeight: "100vh", background: dark ? "linear-gradient(180deg, #144d64ff, #01091aff)" : "linear-gradient(180deg, #0080ffa1, #eef2ff)" }}>
        <TasksProvider>
          <Content />
        </TasksProvider>
      </Box>
    </ThemeProvider>
  );
}
