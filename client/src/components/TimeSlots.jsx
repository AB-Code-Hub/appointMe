import React from 'react';
import { format, getDay, isPast } from 'date-fns';

const TimeSlots = ({ selectedDate, availability, appointments, onSlotClick  }) => {
    // Helper function to get the day name from the date
    const dayOfWeekName = format(selectedDate, 'EEEE'); // e.g., "Monday"

    // Find the availability rules for the selected day
    const dayAvailability = availability.find(day => day.dayOfWeek === dayOfWeekName);

    const generateTimeSlots = () => {
        if (!dayAvailability || !dayAvailability.isAvailable) {
            return [];
        }

        const slots = [];
        const { startTime, endTime, breakTimes } = dayAvailability;
        const interval = 60; // Assuming 60-minute slots

        let currentTime = new Date(selectedDate);
        const [startHour, startMinute] = startTime.split(':').map(Number);
        currentTime.setHours(startHour, startMinute, 0, 0);

        const [endHour, endMinute] = endTime.split(':').map(Number);
        const endTimeDate = new Date(selectedDate);
        endTimeDate.setHours(endHour, endMinute, 0, 0);
            
        const bookedTimeSlots = appointments?.map(app => app.timeSlot);

        while (currentTime < endTimeDate) {
            const timeSlotStr = format(currentTime, 'HH:mm');

            const isBreak = breakTimes.some(br => {
                const [breakStartHour, breakStartMinute] = br.start.split(':').map(Number);
                const breakStartDate = new Date(selectedDate);
                breakStartDate.setHours(breakStartHour, breakStartMinute, 0, 0);

                const [breakEndHour, breakEndMinute] = br.end.split(':').map(Number);
                const breakEndDate = new Date(selectedDate);
                breakEndDate.setHours(breakEndHour, breakEndMinute, 0, 0);

                return currentTime >= breakStartDate && currentTime < breakEndDate;
            });
            
            const isBooked = bookedTimeSlots.includes(timeSlotStr);
            const isSlotInPast = isPast(currentTime);

            if (!isBreak) {
                slots.push({
                    time: timeSlotStr,
                    isBooked: isBooked,
                    isPast: isSlotInPast,
                });
            }

            currentTime.setMinutes(currentTime.getMinutes() + interval);
        }

        return slots;
    };

    const timeSlots = generateTimeSlots();

    if (!dayAvailability || !dayAvailability.isAvailable) {
        return <div className="text-center text-gray-500 mt-10">Not available on this day.</div>;
    }
    
    if (timeSlots.length === 0) {
        return <div className="text-center text-gray-500 mt-10">No available slots for this day.</div>;
    }

    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {timeSlots.map(({ time, isBooked, isPast }) => {
                const isDisabled = isBooked || isPast;
                return (
                    <button
                        key={time}
                        disabled={isDisabled}
                        onClick={() => !isDisabled && onSlotClick(time)}
                        className={`p-3 rounded-lg text-center font-semibold transition-colors duration-200
                            ${isDisabled ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-blue-100 text-blue-800 hover:bg-blue-600 hover:text-white'}
                        `}
                        
                    >
                        {time}
                        {isBooked && <span className="block text-xs font-normal">Booked</span>}
                    </button>
                );
            })}
        </div>
    );
};

export default TimeSlots;