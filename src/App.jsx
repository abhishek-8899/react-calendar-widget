import { useEffect, useState } from "react";
import Header from "./components/Header";
import Calendar from "./components/Calendar";
import AppointmentForm from "./components/AppointmentForm";
import AppointmentList from "./components/AppointmentList";
import LoadingSpinner from "./components/LoadingSpinner";

function App() {
  const [calendar, setCalendar] = useState({
    currentDate: new Date(),
    selectedDate: null,
  });

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  const addAppointment = (appointment) => {
    setAppointments((prev) => [...prev, appointment]);

    console.log(
      "[Analytics] User interacted with React Calendar Widget"
    );
  };

  const deleteAppointment = (id) => {
    setAppointments((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <main className="min-h-screen bg-gray-100 py-10">
      <div className="mx-auto max-w-6xl px-4">

        <Header />

        <div className="mt-8 grid gap-6 lg:grid-cols-2">

          <Calendar
            calendar={calendar}
            setCalendar={setCalendar}
          />

          <div className="space-y-6">

            <AppointmentForm
              date={calendar.selectedDate}
              addAppointment={addAppointment}
            />

            <AppointmentList
              date={calendar.selectedDate}
              appointments={appointments}
              deleteAppointment={deleteAppointment}
            />

          </div>

        </div>
      </div>
    </main>
  );
}

export default App;