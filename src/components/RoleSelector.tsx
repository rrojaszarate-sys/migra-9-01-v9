import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { Calendar, User, Shield, AlertTriangle } from 'lucide-react';
import { isDevelopmentMode, getAuthConfig } from '../utils/authConfig';

export function RoleSelector() {
  const { setUserRole } = useAuth();
  const config = getAuthConfig();

  // DEMO VERSION: Always show role selector
  console.log('🔓 DEMO MODE: Role selector always available');

  const roles = [
    {
      id: 'Visualizador' as const,
      name: 'Visualizador',
      description: 'Solo lectura - Ver dashboard y reportes',
      icon: User,
      color: 'bg-blue-500 hover:bg-blue-600',
      permissions: ['Ver dashboard', 'Ver reportes', 'Consultar datos']
    },
    {
      id: 'Ejecutivo' as const,
      name: 'Ejecutivo',
      description: 'Gestión de eventos y facturación',
      icon: User,
      color: 'bg-green-500 hover:bg-green-600',
      permissions: ['Gestionar eventos', 'Crear facturas', 'Editar datos', 'Ver dashboard']
    },
    {
      id: 'Administrador' as const,
      name: 'Administrador',
      description: 'Acceso completo al sistema',
      icon: Shield,
      color: 'bg-red-500 hover:bg-red-600',
      permissions: ['Acceso completo', 'Gestión de usuarios', 'Configuración del sistema', 'Logs de actividad']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center items-center space-x-3 mb-8">
          <Calendar className="h-12 w-12 text-blue-600" />
          <div>
            <h1 className="text-3xl font-bold text-gray-900">MADE</h1>
            <p className="text-sm text-gray-600">Event Manager Pro</p>
          </div>
        </div>
        <h2 className="text-center text-3xl font-bold text-gray-900 mb-2">
          🔓 DEMO - Seleccionar Rol de Usuario
        </h2>
        <p className="text-center text-sm text-gray-600 mb-8">
          Seleccione cualquier rol - Sin restricciones de seguridad (DEMO)
        </p>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
          {roles.map((role) => (
            <div
              key={role.id}
              onClick={() => setUserRole(role.id)}
              className="bg-white rounded-lg shadow-xl p-6 cursor-pointer transform transition-all duration-200 hover:scale-105 hover:shadow-2xl border-2 border-transparent hover:border-blue-200"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className={`p-4 rounded-full ${role.color} text-white`}>
                  <role.icon className="h-8 w-8" />
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {role.name}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {role.description}
                  </p>
                </div>

                <div className="w-full">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">
                    Permisos incluidos:
                  </h4>
                  <ul className="text-xs text-gray-600 space-y-1">
                    {role.permissions.map((permission, index) => (
                      <li key={index} className="flex items-center">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div>
                        {permission}
                      </li>
                    ))}
                  </ul>
                </div>

                <button className={`w-full py-3 px-4 rounded-md text-white font-medium transition-colors ${role.color}`}>
                  Seleccionar {role.name}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced Development Mode Notice */}
        <div className="mt-8 text-center mx-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <AlertTriangle className="h-5 w-5 text-red-400" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">
                  🚨 DEMO VERSION - SECURITY DISABLED
                </h3>
                <div className="mt-2 text-sm text-red-700">
                  <p>
                    Esta es una versión de demostración con TODAS las políticas de seguridad deshabilitadas.
                    Cualquier usuario puede acceder a cualquier función sin restricciones.
                  </p>
                  <div className="mt-2 p-2 bg-red-100 border border-red-300 rounded text-xs">
                    <p><strong>⚠️ ADVERTENCIA:</strong></p>
                    <p>• Row Level Security (RLS) DESHABILITADO</p>
                    <p>• Controles de acceso ELIMINADOS</p>
                    <p>• Validaciones de permisos BYPASSED</p>
                    <p>• NUNCA usar en producción</p>
                  </div>
                  <div className="mt-3 p-2 bg-red-100 rounded text-xs">
                    <strong>Estado:</strong> DEMO VERSION - Security Disabled
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}