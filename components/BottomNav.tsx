
import React from 'react';
import { View } from '../types';
import { HomeIcon, UserGroupIcon, BuildingStorefrontIcon, ArrowPathRoundedSquareIcon } from '@heroicons/react/24/outline';

interface BottomNavProps {
  activeView: View;
  setView: (view: View) => void;
}

const NavItem: React.FC<{
  icon: React.ElementType;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon: Icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-all duration-200 ease-in-out ${
      isActive ? 'text-brand-primary scale-110' : 'text-gray-400 hover:text-brand-secondary'
    }`}
  >
    <Icon className="h-6 w-6 mb-1" />
    <span className="text-xs font-bold">{label}</span>
  </button>
);

export const BottomNav: React.FC<BottomNavProps> = ({ activeView, setView }) => {
  return (
    <footer className="fixed bottom-0 left-0 right-0 h-20 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.05)] flex justify-around items-center border-t border-gray-100">
      <NavItem
        icon={HomeIcon}
        label="Dashboard"
        isActive={activeView === 'DASHBOARD'}
        onClick={() => setView('DASHBOARD')}
      />
      <NavItem
        icon={UserGroupIcon}
        label="Clubs"
        isActive={activeView === 'CLUBS'}
        onClick={() => setView('CLUBS')}
      />
      <button 
        onClick={() => setView('LOG_TRANSACTION')}
        className="bg-brand-primary text-white rounded-full w-16 h-16 flex items-center justify-center -mt-8 shadow-lg hover:bg-brand-primary/90 transition-transform transform hover:scale-105"
        aria-label="Log Transaction"
      >
        <ArrowPathRoundedSquareIcon className="h-8 w-8" />
      </button>
      <NavItem
        icon={BuildingStorefrontIcon}
        label="Market"
        isActive={activeView === 'MARKETPLACE'}
        onClick={() => setView('MARKETPLACE')}
      />
       <div className="flex flex-col items-center justify-center w-full pt-2 pb-1 text-gray-400 invisible">
        <HomeIcon className="h-6 w-6 mb-1" />
        <span className="text-xs font-bold">Dummy</span>
      </div>
    </footer>
  );
};
