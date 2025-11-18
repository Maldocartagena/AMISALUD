export default function AppointmentCard({ appointment }) {
  return (
    <div className="p-4 bg-white shadow-md rounded-lg border">
      <h3 className="text-lg font-semibold">{appointment.title}</h3>
      <p className="text-gray-600">Fecha: {appointment.date}</p>
      <p className="text-gray-700 mt-2">{appointment.description}</p>
    </div>
  );
}
