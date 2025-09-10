import React from 'react';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';

const Calendar = ({ selectedDate, setSelectedDate }) => {
    // Basic styling for the calendar component
    const css = `
        .rdp-day_selected { 
            background-color: #2563eb !important; // Tailwind's blue-600
        }
        .rdp-day_today { 
            font-weight: bold; 
            color: #2563eb;
        }
    `;

    return (
        <>
            <style>{css}</style>
            <DayPicker
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                disabled={{ before: new Date() }} // Disable past dates
                className="rounded-lg shadow-lg p-4 bg-white"
            />
        </>
    );
};

export default Calendar;