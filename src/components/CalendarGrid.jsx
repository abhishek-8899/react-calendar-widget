import { getCalendarDays } from "../utils/calendar";

const weekDays = [
  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
];

const CalendarGrid = ({ calendar, setCalendar }) => {
  const { currentDate, selectedDate } = calendar;

  const { days, firstDay } = getCalendarDays(currentDate);

  const selectDate = (day) => {
    const date = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      day
    );

    setCalendar((prev) => ({
      ...prev,
      selectedDate: date,
    }));
  };

  const isSelected = (day) => {
    if (!selectedDate) return false;

    return (
      selectedDate.getDate() === day &&
      selectedDate.getMonth() ===
        currentDate.getMonth() &&
      selectedDate.getFullYear() ===
        currentDate.getFullYear()
    );
  };

  const today = new Date();

  const isToday = (day) => {
    return (
      today.getDate() === day &&
      today.getMonth() ===
        currentDate.getMonth() &&
      today.getFullYear() ===
        currentDate.getFullYear()
    );
  };

  return (
    <>
      {/* Week Days */}

      <div className="mb-4 grid grid-cols-7 gap-2">
        {weekDays.map((day) => (
          <div
            key={day}
            className="text-center text-sm font-semibold text-gray-500"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar */}

      <div className="grid grid-cols-7 gap-2">

        {Array.from({ length: firstDay }).map((_, index) => (
          <div key={index}></div>
        ))}

        {days.map((day) => (
          <button
            key={day}
            onClick={() => selectDate(day)}
            className={`
              flex h-12 items-center justify-center rounded-lg
              font-medium transition

              ${
                isSelected(day)
                  ? "bg-gray-800 text-white"
                  : isToday(day)
                  ? "border-2 border-gray-800"
                  : "hover:bg-gray-200"
              }
            `}
          >
            {day}
          </button>
        ))}

      </div>
    </>
  );
};

export default CalendarGrid;