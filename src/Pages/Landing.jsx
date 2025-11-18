import Header from "../components/Header";
import { Calendar, Clock } from 'lucide-react';


const Landing = ({ goToLogin }) => {

   return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50">
      <Header />
      
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Tu salud, <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">más cerca</span> que nunca
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Agenda tus horas médicas y accede a todos tus documentos clínicos desde cualquier lugar.
            </p>
            <button 
              onClick={goToLogin}
              className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition text-lg"
            >
              Ingresar al Sistema
            </button>
          </div>
          
          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center text-3xl">
                📅
              </div>
              <div>
                <h3 className="font-bold text-lg">Próxima cita</h3>
                <p className="text-gray-600">Dra. María González</p>
              </div>
            </div>
            <div className="bg-gradient-to-r from-emerald-50 to-blue-50 rounded-2xl p-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-600">Medicina General</span>
                <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-sm">Confirmada</span>
              </div>
              <div className="flex gap-6 text-gray-700">
                <div className="flex items-center gap-2">
                  <Calendar size={18} />
                  <span>15 Nov 2025</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={18} />
                  <span>10:30 hrs</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Características principales</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center text-3xl mb-4">⚡</div>
            <h3 className="text-xl font-bold mb-3">Rápido y Simple</h3>
            <p className="text-gray-600">Agenda tu hora médica sin filas ni complicaciones.</p>
          </div>
          
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center text-3xl mb-4">📱</div>
            <h3 className="text-xl font-bold mb-3">Disponible 24/7</h3>
            <p className="text-gray-600">Accede cuando lo necesites desde cualquier dispositivo.</p>
          </div>
          
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center text-3xl mb-4">🔒</div>
            <h3 className="text-xl font-bold mb-3">Seguro</h3>
            <p className="text-gray-600">Tus datos protegidos con los más altos estándares.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
