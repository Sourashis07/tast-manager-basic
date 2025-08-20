import React, { useState } from "react";
import {
  Card, CardContent, CardActions, TextField, Button, MenuItem, Stack, Chip
} from "@mui/material";
import { useTasks } from "../context/TasksContext";

const priorities = ["low", "medium", "high"];

export default function TaskForm() {
  const { addTask } = useTasks();
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("medium");
  const [tagsText, setTagsText] = useState("");

  const tags = tagsText.split(",").map(t => t.trim()).filter(Boolean);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({ title, notes, dueDate: dueDate || null, priority, tags });
    setTitle(""); setNotes(""); setDueDate(""); setPriority("medium"); setTagsText("");
  };

  return (
    <Card sx={{ borderRadius: 2, boxShadow: 3 }}>
      <form onSubmit={onSubmit}>
        <CardContent>
          <Stack spacing={2}>
            <TextField
              label="Task title"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
              autoFocus
            />
            <TextField
              label="Notes"
              value={notes}
              onChange={e => setNotes(e.target.value)}
              multiline minRows={2}
            />
            <Stack direction="row" spacing={2}>
              <TextField
                label="Due date"
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
                fullWidth
              />
              <TextField
                select
                label="Priority"
                value={priority}
                onChange={e => setPriority(e.target.value)}
                fullWidth
              >
                {priorities.map(p => <MenuItem key={p} value={p}>{p}</MenuItem>)}
              </TextField>
            </Stack>
            <TextField
              label="Tags (comma separated)"
              value={tagsText}
              onChange={e => setTagsText(e.target.value)}
              helperText={tags.length ? (
                <span>
                  Preview:{" "}
                  {tags.map(t => <Chip key={t} size="small" label={t} sx={{ mr: 0.5 }} />)}
                </span>
              ) : "e.g., work, urgent"}
            />
          </Stack>
        </CardContent>
        <CardActions sx={{ p: 2, pt: 0, pl:13, }}>
          <Button type="submit" variant="contained">Add Task</Button>
        </CardActions>
      </form>
    </Card>
  );
}
