import React, { useMemo, useState } from "react";
import {
  Card, CardContent, CardActions, Typography, Chip, Stack, IconButton, TextField, MenuItem, Button, Tooltip
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import { useTasks } from "../context/TasksContext";

const statusOptions = ["todo", "in-progress", "done"];
const priorityOrder = { high: 3, medium: 2, low: 1 };

function daysUntil(dateStr) {
  if (!dateStr) return null;
  const today = new Date();
  const d = new Date(dateStr + "T00:00:00");
  const diff = Math.floor((d - new Date(today.getFullYear(), today.getMonth(), today.getDate())) / (1000 * 60 * 60 * 24));
  return diff;
}

export default function TaskItem({ task }) {
  const { updateTask, deleteTask } = useTasks();
  const [editing, setEditing] = useState(false);

  const [title, setTitle] = useState(task.title);
  const [notes, setNotes] = useState(task.notes);
  const [dueDate, setDueDate] = useState(task.dueDate || "");
  const [priority, setPriority] = useState(task.priority);
  const [tagsText, setTagsText] = useState(task.tags.join(", "));

  const dleft = useMemo(() => daysUntil(task.dueDate), [task.dueDate]);

  const save = () => {
    const tags = tagsText.split(",").map(t => t.trim()).filter(Boolean);
    if (!title.trim()) return;
    updateTask(task.id, { title: title.trim(), notes, dueDate: dueDate || null, priority, tags });
    setEditing(false);
  };

  const priorityChipColor = task.priority === "high" ? "error" : task.priority === "medium" ? "warning" : "default";
  const statusColor = task.status === "done" ? "success" : task.status === "in-progress" ? "info" : "default";

  return (
    <Card sx={{ borderRadius: 2, boxShadow: 2 }}>
      <CardContent>
        {!editing ? (
          <Stack spacing={1}>
            <Stack direction="row" alignItems="center" justifyContent="space-between">
              <Typography variant="h6" sx={{ textDecoration: task.status === "done" ? "line-through" : "none" }}>
                {task.title}
              </Typography>
              <Stack direction="row" spacing={1}>
                <Chip size="small" label={task.priority} color={priorityChipColor} />
                <Chip size="small" label={task.status} color={statusColor} />
                {task.dueDate && (
                  <Chip
                    size="small"
                    label={
                      dleft === 0 ? "Due today" :
                      dleft < 0 ? `Overdue ${Math.abs(dleft)}d` :
                      `Due in ${dleft}d`
                    }
                    color={dleft < 0 ? "error" : dleft === 0 ? "warning" : "default"}
                  />
                )}
              </Stack>
            </Stack>
            {!!task.tags.length && (
              <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
                {task.tags.map(t => <Chip key={t} size="small" label={t} variant="outlined" />)}
              </Stack>
            )}
            {task.notes && <Typography variant="body2" color="text.secondary">{task.notes}</Typography>}
          </Stack>
        ) : (
          <Stack spacing={2}>
            <TextField label="Title" value={title} onChange={e => setTitle(e.target.value)} required />
            <TextField label="Notes" value={notes} onChange={e => setNotes(e.target.value)} multiline minRows={2} />
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <TextField
                label="Due date"
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
                fullWidth
              />
              <TextField select label="Priority" value={priority} onChange={e => setPriority(e.target.value)} fullWidth>
                <MenuItem value="low">low</MenuItem>
                <MenuItem value="medium">medium</MenuItem>
                <MenuItem value="high">high</MenuItem>
              </TextField>
            </Stack>
            <TextField
              label="Tags (comma separated)"
              value={tagsText}
              onChange={e => setTagsText(e.target.value)}
            />
          </Stack>
        )}
      </CardContent>
      <CardActions sx={{ justifyContent: "space-between", px: 2, pb: 2 }}>
        <Stack direction="row" spacing={2}>
          <TextField
            select
            size="small"
            label="Status"
            value={task.status}
            onChange={e => updateTask(task.id, { status: e.target.value })}
            sx={{ minWidth: 150 }}
          >
            {statusOptions.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
          </TextField>
          <Tooltip title="Delete">
            <IconButton onClick={() => deleteTask(task.id)}><DeleteIcon /></IconButton>
          </Tooltip>
        </Stack>
        {!editing ? (
          <Tooltip title="Edit">
            <IconButton onClick={() => setEditing(true)}><EditIcon /></IconButton>
          </Tooltip>
        ) : (
          <Stack direction="row" spacing={1}>
            <Button startIcon={<CloseIcon />} onClick={() => setEditing(false)}>Cancel</Button>
            <Button variant="contained" startIcon={<SaveIcon />} onClick={save}>Save</Button>
          </Stack>
        )}
      </CardActions>
    </Card>
  );
}
