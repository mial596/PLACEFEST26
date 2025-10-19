import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { User, ROLES } from '../types';

interface NavigationProps {
  activeView: string;
  setActiveView: (view: any) => void;
  currentUser: User | null;
  isOpen: boolean;
  onClose: () => void;
}

const NavLink: React.FC<{
  label: string;
  active: boolean;
  onClick: () => void;
  icon: React.ReactElement;
}> = ({ label, active, onClick, icon }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center justify-start text-base px-6 py-4 rounded-l-full relative transition-colors duration-200 ${
      active
        ? 'text-white bg-red-radish'
        : 'text-gray-300 hover:bg-genie hover:text-white'
    }`}
  >
    <div className="w-6 h-6 mr-4">{icon}</div>
    <span className="font-semibold tracking-wider uppercase">{label}</span>
  </button>
);

export const Navigation: React.FC<NavigationProps> = ({ activeView, setActiveView, currentUser, isOpen, onClose }) => {
  const { isAuthenticated, loginWithRedirect, logout, user } = useAuth0();
  
  const role = currentUser?.role || ROLES.GUEST;

  const ICONS = {
    GALLERY: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></svg>,
    NEWS: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 18V6.375c0-.621.504-1.125 1.125-1.125H9.75" /></svg>,
    SUBMIT: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 8.25H7.5a2.25 2.25 0 00-2.25 2.25v9a2.25 2.25 0 002.25 2.25h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25H15m0-3l-3-3m0 0l-3 3m3-3v11.25" /></svg>,
    VOTE: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-1.5h5.25m-5.25 0h5.25m-5.25 0h5.25m-5.25 0h5.25M3 4.5h15a2.25 2.25 0 012.25 2.25v10.5a2.25 2.25 0 01-2.25 2.25H3a2.25 2.25 0 01-2.25-2.25V6.75A2.25 2.25 0 013 4.5z" /></svg>,
    JURY: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" /></svg>,
    ADMIN: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M10.343 3.94c.09-.542.56-1.007 1.11-1.11a1.25 1.25 0 011.08 0l.09.06a1.25 1.25 0 001.079.255l.138-.05a1.25 1.25 0 011.233.566l.075.13a1.25 1.25 0 00.916.653l.149-.01a1.25 1.25 0 011.233 1.05l.034.143a1.25 1.25 0 00.653.916l.13.075a1.25 1.25 0 01.566 1.233l-.05.138a1.25 1.25 0 00.255 1.079l.06.09a1.25 1.25 0 010 1.08l-.06.09a1.25 1.25 0 00-.255 1.079l.05.138a1.25 1.25 0 01-.566 1.233l-.13.075a1.25 1.25 0 00-.916.653l-.149-.01a1.25 1.25 0 01-1.233 1.05l-.034.143a1.25 1.25 0 00-.653.916l-.13.075a1.25 1.25 0 01-1.233.566l.05-.138a1.25 1.25 0 00-.255-1.079l-.06-.09a1.25 1.25 0 01-1.08 0l-.09-.06a1.25 1.25 0 00-1.079-.255l-.138.05a1.25 1.25 0 01-1.233-.566l-.075-.13a1.25 1.25 0 00-.916-.653l-.149.01a1.25 1.25 0 01-1.233-1.05l-.034-.143a1.25 1.25 0 00-.653-.916l-.13-.075a1.25 1.25 0 01-.566-1.233l.05-.138a1.25 1.25 0 00.255-1.079l.06-.09a1.25 1.25 0 010-1.08l.06-.09a1.25 1.25 0 00.255-1.079l-.05-.138a1.25 1.25 0 01.566-1.233l.13-.075a1.25 1.25 0 00.916-.653l.149.01a1.25 1.25 0 011.233 1.05l.034-.143a1.25 1.25 0 00.653-.916l.13-.075a1.25 1.25 0 011.233-.566l-.05.138a1.25 1.25 0 00.255 1.079l.06.09a1.25 1.25 0 011.08 0z" /><path d="M12 15a3 3 0 100-6 3 3 0 000 6z" /></svg>,
    MERCH: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.658-.463 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg>,
  };

  const handleNavClick = (view: string) => {
    setActiveView(view);
    onClose();
  };

  return (
    <aside className={`fixed top-0 left-0 h-screen bg-galaxea border-r border-genie flex flex-col z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0 w-64' : '-translate-x-full'} md:translate-x-0 md:w-64`}>
      <div className="h-20 flex items-center shrink-0 justify-start pl-6">
          <h1 className="text-2xl font-display text-white tracking-widest uppercase cursor-pointer" onClick={() => handleNavClick('gallery')}>
            Place<span className="text-red-radish">Fest</span> 26
          </h1>
      </div>
      <nav className="flex-grow flex flex-col space-y-2 mt-8 pr-4">
        <NavLink label="Galería" active={activeView === 'gallery'} onClick={() => handleNavClick('gallery')} icon={ICONS.GALLERY} />
        <NavLink label="Noticias" active={activeView === 'news'} onClick={() => handleNavClick('news')} icon={ICONS.NEWS} />
        <NavLink label="Votar" active={activeView === 'vote'} onClick={() => handleNavClick('vote')} icon={ICONS.VOTE} />
        <NavLink label="Merch" active={activeView === 'merch'} onClick={() => handleNavClick('merch')} icon={ICONS.MERCH} />
        
        {isAuthenticated && (
          <>
            {(role === ROLES.ARTIST || role === ROLES.ADMIN) && <NavLink label="Enviar" active={activeView === 'submit'} onClick={() => handleNavClick('submit')} icon={ICONS.SUBMIT} />}
            {(role === ROLES.JURY) && <NavLink label="Jurado" active={activeView === 'jury'} onClick={() => handleNavClick('jury')} icon={ICONS.JURY} />}
            {(role === ROLES.ADMIN) && <NavLink label="Admin" active={activeView === 'admin'} onClick={() => handleNavClick('admin')} icon={ICONS.ADMIN} />}
          </>
        )}
      </nav>
        {/* User Profile / Auth Section */}
      <div className="p-4 border-t border-genie">
        {isAuthenticated && user ? (
          <div className="w-full">
            <div className="flex items-center gap-3 p-2 w-full justify-start">
              <img
                src={user.picture}
                alt={user.name}
                className="w-10 h-10 rounded-full border-2 border-thalassophile flex-shrink-0"
              />
              <div className="overflow-hidden flex-grow">
                 <p className="font-semibold text-white truncate text-sm">{user.name}</p>
                 <p className="text-gray-400 text-xs truncate">{user.email}</p>
              </div>
            </div>
             <button
                onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
                className="w-full bg-genie text-white font-bold mt-2 py-3 px-2 rounded-lg hover:bg-red-radish transition-all text-xs flex items-center justify-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" /></svg>
                <span>Cerrar Sesión</span>
              </button>
          </div>
        ) : (
          <button
            onClick={() => loginWithRedirect()}
            className="w-full bg-red-radish text-white font-bold py-3 px-4 rounded-lg hover:bg-red-700 transition-all flex items-center justify-center gap-2"
          >
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>
             <span className="tracking-wider">INICIAR SESIÓN</span>
          </button>
        )}
      </div>
    </aside>
  );
};
