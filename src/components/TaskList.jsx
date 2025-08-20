import React, { useMemo } from "react";
import { Stack, Typography, Divider } from "@mui/material";
import TaskItem from "./TaskItem";

export default function TaskList({ tasks }) {
  const summary = useMemo(() => {
    const total = tasks.length;
    const todo = tasks.filter(t => t.status === "todo").length;
    const prog = tasks.filter(t => t.status === "in-progress").length;
    const done = tasks.filter(t => t.status === "done").length;
    return { total, todo, prog, done };
  }, [tasks]);

  return (
    <Stack spacing={2}>
      <Typography variant="subtitle2" color="text.secondary">
        {summary.total} tasks — {summary.todo} todo • {summary.prog} in progress • {summary.done} done
      </Typography>
      <Divider />
      <Stack spacing={2}>
        {tasks.map(t => <TaskItem key={t.id} task={t} />)}
        {!tasks.length && (
          <Typography variant="body2" color="text.secondary">
            No tasks match your filters.
          </Typography>
        )}
      </Stack>
    </Stack>
  );
}
