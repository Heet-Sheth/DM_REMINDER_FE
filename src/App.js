import React, { useState } from "react";
import {
  Container,
  Box,
  TextField,
  Button,
  Typography,
  Paper,
} from "@mui/material";
import { Send as SendIcon } from "@mui/icons-material";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const formattedDate = date ? date.toISOString() : "";
    const message = JSON.stringify({
      title: title,
      description: description,
      date: formattedDate,
    });

    if (window.Telegram && window.Telegram.WebApp) {
      window.Telegram.WebApp.sendData(message);
    }
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Container maxWidth="sm" className="app-container">
        <Box className="app-title">
          <Typography variant="h4" component="h1" gutterBottom align="center">
            Nudge Me
          </Typography>
        </Box>

        <Paper elevation={3} className="form-paper">
          <Box
            component="form"
            onSubmit={handleSubmit}
            className="form-container"
          >
            <TextField
              fullWidth
              label="Title"
              variant="outlined"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              margin="normal"
              required
              className="custom-textfield"
            />

            <TextField
              fullWidth
              label="Description"
              variant="outlined"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              margin="normal"
              multiline
              rows={4}
              required
              className="custom-textfield"
            />

            <DateTimePicker
              label="Date & Time"
              value={date}
              onChange={(newValue) => setDate(newValue)}
              className="custom-datetime-picker"
              slotProps={{
                textField: {
                  fullWidth: true,
                  margin: "normal",
                  required: true,
                  variant: "outlined",
                  className: "custom-datetime-picker",
                },
              }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              startIcon={<SendIcon />}
              size="large"
              className="submit-button"
            >
              Submit Reminder
            </Button>
          </Box>
        </Paper>
      </Container>
    </LocalizationProvider>
  );
}

export default App;
