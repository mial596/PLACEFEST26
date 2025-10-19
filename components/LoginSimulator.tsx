import React from 'react';
// FIX: Use absolute paths for imports to fix module resolution errors.
import { Role, User, ROLES } from '../types';

// FIX: MOCK_USERS was removed from constants.ts. Re-defining it locally as this component seems to be a debug/simulator tool.
const MOCK_USERS: User[] = [
  { sub: 'auth0|artist', name: 'Artista', email: 'artist@placefest.com', role: ROLES.ARTIST, picture: 'https://i.pravatar.cc/150?u=artist' },
  { sub: 'auth0|jury', name: 'Jurado', email: 'jury@placefest.com', role: ROLES.JURY, picture: 'https://i.pravatar.cc/150?u=jury' },
  { sub: 'auth0|admin', name: 'Admin', email: 'admin@placefest.com', role: ROLES.ADMIN, picture: 'https://i.pravatar.cc/150?u=admin' },
  { sub: 'guest-user', name: 'Invitado', email: '', role: ROLES.GUEST, picture: 'https://i.pravatar.cc/150?u=guest' },
];

interface LoginSimulatorProps {
  setCurrentUser: (user: User) => void;
  currentUser: User;
}

export const LoginSimulator: React.FC<LoginSimulatorProps> = ({ setCurrentUser, currentUser }) => {
  return (
    <div className="fixed bottom-4 right-4 bg-[#2c3066]/80 backdrop-blur-sm p-4 rounded-lg shadow-2xl border border-[#454168] z-50">
      <h4 className="text-white text-sm font-bold mb-3 text-center">Cambiar Rol</h4>
      <div className="flex flex-wrap gap-2 justify-center">
        {MOCK_USERS.map((user) => (
          <button
            // FIX: Use the unique 'sub' property from the User object for the key. 'id' does not exist.
            key={user.sub}
            onClick={() => setCurrentUser(user)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all duration-200 ${
              currentUser.role === user.role
                ? 'bg-[#f23a48] text-white ring-2 ring-offset-2 ring-offset-[#2c3066] ring-[#f23a48] animate-pulse'
                : 'bg-[#454168] text-[#66b3cc] hover:bg-[#f23a48] hover:text-white'
            }`}
          >
            {user.role}
          </button>
        ))}
      </div>
       <p className="text-center text-xs text-gray-400 mt-2">Sesión iniciada: <span className="font-bold text-white">{currentUser.name}</span></p>
    </div>
  );
};