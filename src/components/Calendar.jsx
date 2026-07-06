import CalendarHeader from "./CalendarHeader";
import CalendarGrid from "./CalendarGrid";

const Calendar = ({ calendar, setCalendar }) => {
  return (
    <section className="rounded-xl bg-white p-6 shadow">
      <CalendarHeader
        calendar={calendar}
        setCalendar={setCalendar}
      />

      <CalendarGrid
        calendar={calendar}
        setCalendar={setCalendar}
      />
    </section>
  );
};

export default Calendar;