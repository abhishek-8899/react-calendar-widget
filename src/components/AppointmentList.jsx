import Button from "./Button";
import EmptyState from "./EmptyState";

const AppointmentList = ({
  date,
  appointments,
  deleteAppointment,
}) => {
  if (!date) {
    return (
      <div className="rounded-xl bg-white p-6 shadow">
        <h2 className="mb-4 text-xl font-bold">
          Appointments
        </h2>

        <EmptyState message="Select a date to see appointments." />
      </div>
    );
  }

  const list = appointments.filter(
    (item) =>
      item.date.toDateString() === date.toDateString()
  );

  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="mb-5 text-xl font-bold">
        Appointments
      </h2>

      {list.length === 0 ? (
        <EmptyState message="No appointments found." />
      ) : (
        <div className="space-y-4">
          {list.map((item) => (
            <div
              key={item.id}
              className="flex items-start justify-between rounded-lg border border-gray-200 p-4"
            >
              <div>
                <h3 className="font-semibold">
                  {item.patientName}
                </h3>

                <p className="mt-1 text-sm text-gray-600">
                  🕒 {item.appointmentTime}
                </p>

                {item.reason && (
                  <p className="mt-1 text-sm text-gray-600">
                    📝 {item.reason}
                  </p>
                )}
              </div>

              <Button
                variant="danger"
                onClick={() =>
                  deleteAppointment(item.id)
                }
              >
                Delete
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AppointmentList;