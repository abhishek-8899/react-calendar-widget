export const validateAppointment = (form) => {
  const errors = {};

  if (!form.patientName.trim()) {
    errors.patientName = "Patient name is required";
  }

  if (!form.appointmentTime) {
    errors.appointmentTime = "Please select a time";
  }

  return errors;
};