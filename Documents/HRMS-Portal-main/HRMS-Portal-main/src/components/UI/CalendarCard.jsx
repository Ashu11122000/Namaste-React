// src/components/dashboard/CalendarCard.jsx
import React from "react";

const CalendarCard = ({ day, date, active, events = [] }) => {
  return (
    <div
      className={`
        flex flex-col items-center justify-center w-16 h-20 rounded-2xl cursor-pointer transition-all duration-300
        ${active ? "bg-purple-600 text-white shadow-lg ring-2 ring-purple-400" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}
        relative
      `}
    >
      {/* Day */}
      <span className="text-xs font-medium">{day}</span>

      {/* Date */}
      <span className="text-lg font-semibold mt-1">{date}</span>

      {/* Event Indicators */}
      <div className="absolute bottom-2 flex space-x-1">
        {events.slice(0, 3).map((event, idx) => (
          <span
            key={idx}
            className={`w-2 h-2 rounded-full animate-pulse`}
            style={{ backgroundColor: event.color || "#3b82f6" }}
            title={event.title}
          ></span>
        ))}
        {events.length > 3 && (
          <span className="text-[10px] text-gray-500 font-semibold">+{events.length - 3}</span>
        )}
      </div>
    </div>
  );
};

export default CalendarCard;
