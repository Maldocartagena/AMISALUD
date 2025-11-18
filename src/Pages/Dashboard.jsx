// src/Pages/Dashboard.jsx
import { Calendar, FileText, Clock } from "lucide-react";
import Header from "../Components/Header";
import AppointmentCard from "../Components/AppointmentCard";
import DocumentCard from "../Components/DocumentCard";

export default function Dashboard({ onLogout }) {
  const appointments = [
    { id: 1, title: "Consulta General", date: "2025-11-20", description: "Revisión médica." },
    { id: 2, title: "Control Nutricional", date: "2025-11-25", description: "Seguimiento alimenticio." }
  ];

  const documents = [
    { id: 1, name: "Resultados de Exámenes", type: "PDF" },
    { id: 2, name: "Indicaciones Médicas", type: "DOCX" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header showNav={true} onLogout={onLogout} />

      <main className="max-w-7xl mx-auto px-4 py-8">

        {/* Bienvenida */}
        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-3xl p-8 md:p-12 text-white mb-8">
          <h1 className="text-4xl font-bold mb-2">¡Hola, Usuario! 👋</h1>
          <p className="text-emerald-50 text-lg">Bienvenido a tu centro de salud digital</p>
        </div>

        {/* Estadísticas */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <Calendar className="mx-auto mb-3" size={32} />
            <h3 className="font-bold text-xl">Citas Agendadas</h3>
            <p className="text-gray-600 text-lg">{appointments.length}</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <FileText className="mx-auto mb-3" size={32} />
            <h3 className="font-bold text-xl">Documentos</h3>
            <p className="text-gray-600 text-lg">{documents.length}</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <Clock className="mx-auto mb-3" size={32} />
            <h3 className="font-bold text-xl">Próxima Cita</h3>
            <p className="text-gray-600 text-lg">1</p>
          </div>
        </div>

        {/* Citas */}
        <h2 className="text-2xl font-bold mt-4">Próximas Citas</h2>
        <div className="grid gap-4 md:grid-cols-2 mt-4">
          {appointments.map((a) => (
            <AppointmentCard key={a.id} appointment={a} />
          ))}
        </div>

        {/* Documentos */}
        <h2 className="text-2xl font-bold mt-8">Documentos Disponibles</h2>
        <div className="grid gap-4 md:grid-cols-2 mt-4">
          {documents.map((d) => (
            <DocumentCard key={d.id} document={d} />
          ))}
        </div>

      </main>
    </div>
  );
}
