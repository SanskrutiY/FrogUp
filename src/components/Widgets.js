import React, {useState} from "react";
import { Box, Paper } from '@mui/material';
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import * as repository from "../repository";
import { colors } from "../theme/palette";

export default function Widgets({ setNotes, setError }) {

    const [selectedDate, setSelectedDate] = useState(dayjs());

    const handleDateChange = (date) => {
        setSelectedDate(date);
        const formattedDate = date.format("YYYY-MM-DD");
        repository.getByParticularDate(
            formattedDate,
            setNotes,
            setError
        );
    };

    return(
    <Box sx={{ width: "100%" }}>
        <Paper
            elevation={2}
            sx={{
                borderRadius: 3,
                bgcolor: colors.paper,
                border: `1px solid ${colors.lightOchre}`,
                overflow: "hidden",
            }}
        >
            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DateCalendar
                    value={selectedDate}
                    onChange={handleDateChange}
                    sx={{
                        width: "100%",
                        maxWidth: "100%",
                        "& .MuiPickersCalendarHeader-root": {
                            px: 1,
                        },
                    }}
                />
            </LocalizationProvider>
        </Paper>
    </Box>
    );
};