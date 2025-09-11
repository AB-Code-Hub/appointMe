import React from 'react';
import { format, getDay, isPast, addMinutes } from 'date-fns';

const TimeSlots = ({ selectedDate, availability, appointments, onSlotClick }) => {
  // Helper function to get the day name from the date
  const dayOfWeekName = format(selectedDate, 'EEEE'); // e.g., "Monday"

  

  // Find the availability rules for the selected day
  const dayAvailability = availability?.find(day => day.dayOfWeek === dayOfWeekName);



  const generateTimeSlots = () => {
    if (!dayAvailability || !dayAvailability.isAvailable) {
      return [];
    }

    const slots = [];
    const { startTime, endTime, breakTimes = [] } = dayAvailability;
    const interval = 60; // 60-minute slots
    
    let currentTime = new Date(selectedDate);
    const [startHour, startMinute] = startTime?.split(':').map(Number);
    currentTime.setHours(startHour, startMinute, 0, 0);

    const [endHour, endMinute] = endTime?.split(':').map(Number);
    const endTimeDate = new Date(selectedDate);
    endTimeDate.setHours(endHour, endMinute, 0, 0);
        
    const bookedTimeSlots = appointments?.map(app => app.timeSlot) || [];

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

      currentTime = addMinutes(currentTime, interval);
    }

    return slots;
  };

  const timeSlots = generateTimeSlots();

  if (!dayAvailability || !dayAvailability.isAvailable) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center bg-gray-50 rounded-lg border border-gray-200 mt-6">
        <div className="text-2xl text-gray-400 mb-2">⏰</div>
        <h3 className="text-lg font-medium text-gray-700">Not Available</h3>
        <p className="text-gray-500 mt-1">No availability on {dayOfWeekName}s</p>
      </div>
    );
  }
  
  if (timeSlots.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center bg-gray-50 rounded-lg border border-gray-200 mt-6">
        <div className="text-2xl text-gray-400 mb-2">📅</div>
        <h3 className="text-lg font-medium text-gray-700">Fully Booked</h3>
        <p className="text-gray-500 mt-1">No available slots for this day</p>
      </div>
    );
  }

  return (
    <div className="mt-6">
      {/* <h3 className="text-lg font-semibold text-gray-800 mb-4">
        Available Time Slots for me {format(selectedDate, 'MMMM do, yyyy')}
      </h3> */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {timeSlots.map(({ time, isBooked, isPast }) => {
          const isDisabled = isBooked || isPast;
          return (
            <button
              key={time}
              disabled={isDisabled}
              onClick={() => !isDisabled && onSlotClick(time)}
              className={`p-3 rounded-lg text-center font-medium transition-all duration-200 relative
                ${isDisabled 
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                  : 'bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white hover:shadow-md hover:-translate-y-0.5'
                }
                ${!isDisabled && 'border border-blue-200'}
              `}
            >
              <span className="block text-lg font-semibold">{time}</span>
              {isBooked && (
                <span className="absolute top-1 right-1">
                  <span className="bg-red-100 text-red-800 text-xs px-1.5 py-0.5 rounded-full">Booked</span>
                </span>
              )}
              {isPast && !isBooked && (
                <span className="absolute top-1 right-1">
                  <span className="bg-gray-300 text-gray-600 text-xs px-1.5 py-0.5 rounded-full">Past</span>
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default TimeSlots;