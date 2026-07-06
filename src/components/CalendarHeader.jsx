import Button from "./Button";

const CalendarHeader = ({ calendar, setCalendar }) => {
  const { currentDate } = calendar;

  const month = currentDate.toLocaleString("default", {
    month: "long",
  });

  const year = currentDate.getFullYear();

  const changeMonth = (value) => {
    const date = new Date(currentDate);
    date.setMonth(date.getMonth() + value);

    setCalendar((prev) => ({
      ...prev,
      currentDate: date,
    }));
  };

  return (
    <div className="mb-6 flex items-center justify-between">
      <Button
        variant="outline"
        onClick={() => changeMonth(-1)}
        aria-label="Previous month"
      >
        ←
      </Button>

      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800">
          {month}
        </h2>

        <p className="text-sm text-gray-500">
          {year}
        </p>
      </div>

      <Button
        variant="outline"
        onClick={() => changeMonth(1)}
        aria-label="Next month"
      >
        →
      </Button>
    </div>
  );
};

export default CalendarHeader;