import { useState } from "react";
import { FaUser, FaEnvelope, FaShieldAlt, FaCamera, FaPhone, FaCheckCircle } from "react-icons/fa";
import { toast } from "sonner";
import avatar from "../assets/avatar.png";

export default function Perfil() {
  const [userData, setUserData] = useState({
    name: "Usuario Admin",
    email: "admin@cybersac.com",
    role: "Administrador General",
    phone: "+51 999 999 999",
  });

  const handleUserChange = (e) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    toast.success("Perfil actualizado correctamente");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h3 className="text-3xl font-bold text-gray-800">Mi Perfil</h3>
        <p className="text-sm text-gray-500 mt-1">Gestiona tu información personal y datos de contacto</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    
        <div className="bg-white rounded-2xl border border-gray-200/60 shadow-sm p-6 flex flex-col items-center text-center h-fit">
          <div className="relative mb-4" >
            <img
              src={avatar}
              alt="Avatar"
              className="w-28 h-28 rounded-full object-cover border-4 border-orange-500/20 shadow-md bg-gray-800"
            />
            <label className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full cursor-pointer shadow-sm transition-all">
              <FaCamera size={12} />
              <input type="file" className="hidden" accept="image/*" onChange={() => toast.info("Función de cambiar foto próximamente")} />
            </label>
          </div>
          
          <h4 className="text-lg font-bold text-gray-800">{userData.name}</h4>
          <p className="text-xs text-gray-400 mt-0.5">{userData.email}</p>
          
          <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 bg-orange-500/10 text-orange-600 rounded-full text-xs font-semibold">
            <FaShieldAlt size={12} />
            <span>{userData.role}</span>
          </div>

          <div className="mt-6 w-full pt-4 border-t border-gray-100 text-left">
            <div className="flex items-center gap-2 text-xs text-emerald-600 font-medium bg-emerald-50 px-3 py-2 rounded-xl">
              <FaCheckCircle size={14} />
              <span>Autenticación segura por OTP activa</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="bg-white rounded-2xl border border-gray-200/60 shadow-sm p-6">
            <h4 className="text-base font-bold text-gray-800 mb-4 flex items-center gap-2">
              <FaUser className="text-blue-600" size={16} />
              Información de la Cuenta
            </h4>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Nombre Completo</label>
                <input
                  type="text"
                  name="name"
                  value={userData.name}
                  onChange={handleUserChange}
                  className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-gray-50 transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Correo Electrónico (para recibir código OTP)</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                    <FaEnvelope size={14} />
                  </span>
                  <input
                    type="email"
                    name="email"
                    value={userData.email}
                    onChange={handleUserChange}
                    className="w-full border border-slate-300 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-gray-50 transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Teléfono</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                    <FaPhone size={14} />
                  </span>
                  <input
                    type="text"
                    name="phone"
                    value={userData.phone}
                    onChange={handleUserChange}
                    className="w-full border border-slate-300 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-gray-50 transition-all"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-gray-100">
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-medium text-white rounded-xl bg-linear-to-r from-[#af6ab3] to-[#4968da] hover:opacity-90 transition-opacity shadow-sm cursor-pointer"
                >
                  Guardar Cambios
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}