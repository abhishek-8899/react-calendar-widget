import { useState } from "react";
import Button from "./Button";
import { validateAppointment } from "../utils/validation";
import { sanitizeInput } from "../utils/sanitizeInput";

const AppointmentForm = ({ date, addAppointment }) => {
  const [form, setForm] = useState({
    patientName: "",
    appointmentTime: "",
    reason: "",
  });

  const [errors, setErrors] = useState({});

  const changeValue = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const submitForm = (e) => {
    e.preventDefault();

    if (!date) {
      alert("Please select a date first.");
      return;
    }

    const validation = validateAppointment(form);

    if (Object.keys(validation).length) {
      setErrors(validation);
      return;
    }

    addAppointment({
      id: Date.now(),
      patientName: sanitizeInput(form.patientName),
      appointmentTime: form.appointmentTime,
      reason: sanitizeInput(form.reason),
      date,
    });

    setForm({
      patientName: "",
      appointmentTime: "",
      reason: "",
    });

    setErrors({});
  };

  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="mb-5 text-xl font-bold">
        Book Appointment
      </h2>

      <form
        onSubmit={submitForm}
        className="space-y-4"
      >
        <div>
          <label className="mb-1 block text-sm font-medium">
            Patient Name
          </label>

          <input
            type="text"
            name="patientName"
            value={form.patientName}
            onChange={changeValue}
            className={`w-full rounded-lg border p-2 outline-none focus:ring-2 focus:ring-gray-400 ${
              errors.patientName
                ? "border-red-500"
                : "border-gray-300"
            }`}
          />

          {errors.patientName && (
            <p className="mt-1 text-sm text-red-500">
              {errors.patientName}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            Appointment Time
          </label>

          <input
            type="time"
            name="appointmentTime"
            value={form.appointmentTime}
            onChange={changeValue}
            className={`w-full rounded-lg border p-2 outline-none focus:ring-2 focus:ring-gray-400 ${
              errors.appointmentTime
                ? "border-red-500"
                : "border-gray-300"
            }`}
          />

          {errors.appointmentTime && (
            <p className="mt-1 text-sm text-red-500">
              {errors.appointmentTime}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            Reason
          </label>

          <textarea
            rows="3"
            name="reason"
            value={form.reason}
            onChange={changeValue}
            className="w-full rounded-lg border border-gray-300 p-2 outline-none focus:ring-2 focus:ring-gray-400"
          />
        </div>

        <Button
          type="submit"
          className="w-full"
        >
          Add Appointment
        </Button>
      </form>
    </div>
  );
};

export default AppointmentForm;