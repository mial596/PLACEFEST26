import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';

export const AuthNav: React.FC = () => {
  const { loginWithRedirect, logout, user, isAuthenticated, isLoading } = useAuth0();

  if (isLoading) {
    return <div className="w-8 h-8 border-2 border-dashed rounded-full animate-spin border-white"></div>;
  }

  if (isAuthenticated && user) {
    return (
      <div className="relative group">
        <button className="flex items-center gap-3 p-2 rounded-lg transition-colors hover:bg-galaxea">
          <img
            src={user.picture}
            alt={user.name}
            className="w-10 h-10 rounded-full border-2 border-genie"
          />
          <span className="hidden md:inline font-semibold text-white">{user.name}</span>
           <svg className="w-4 h-4 text-gray-400 hidden md:inline transition-transform group-hover:rotate-180" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
        </button>
        <div className="absolute top-full right-0 mt-2 w-48 bg-galaxea rounded-md shadow-lg border border-genie py-1 opacity-0 group-hover:opacity-100 transition-all duration-200 invisible group-hover:visible transform scale-95 group-hover:scale-100 origin-top-right">
          <button
            onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
            className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-genie hover:text-white"
          >
            Cerrar Sesión
          </button>
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={() => loginWithRedirect()}
      className="bg-red-radish text-white font-bold py-2 px-6 rounded-lg hover:bg-red-700 transition-all transform hover:scale-105"
    >
      Iniciar Sesión
    </button>
  );
};