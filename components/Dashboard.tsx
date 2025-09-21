
import React from 'react';
import { Member, Transaction, Engagement } from '../types';
import { members } from '../data/mockData';
import { Card } from './common/Card';
import { CurrencyDollarIcon, CalendarDaysIcon, SparklesIcon, HeartIcon } from '@heroicons/react/24/outline';

interface DashboardProps {
  currentUser: Member;
  transactions: Transaction[];
  engagements: Engagement[];
}

const ProfileCard: React.FC<{ user: Member }> = ({ user }) => (
  <Card className="flex items-center space-x-4 bg-gradient-to-br from-brand-light to-white">
    <img src={user.avatar} alt={user.name} className="h-24 w-24 rounded-full border-4 border-white shadow-md" />
    <div>
      <h2 className="text-2xl font-bold font-serif text-brand-primary">{user.name}</h2>
      <p className="text-gray-500">{user.age} years old</p>
      <div className="flex items-center mt-2">
        <CurrencyDollarIcon className="h-6 w-6 text-brand-secondary" />
        <p className="text-xl font-bold text-brand-secondary ml-2">{user.iamsBalance} <span className="text-sm font-normal">I AMs</span></p>
      </div>
    </div>
  </Card>
);

const HistoryItem: React.FC<{ 
    icon: React.ElementType, 
    title: string, 
    subtitle: string, 
    value?: string,
    color: string 
}> = ({ icon: Icon, title, subtitle, value, color }) => (
    <li className="flex items-center space-x-4 py-3">
        <div className={`rounded-full p-3 bg-${color}/10 text-${color}`}>
            <Icon className="h-6 w-6" />
        </div>
        <div className="flex-1">
            <p className="font-bold text-brand-text">{title}</p>
            <p className="text-sm text-gray-500">{subtitle}</p>
        </div>
        {value && <p className={`font-bold text-${color}`}>{value}</p>}
    </li>
);

export const Dashboard: React.FC<DashboardProps> = ({ currentUser, transactions, engagements }) => {
  const userTransactions = transactions.filter(t => t.fromId === currentUser.id || t.toId === currentUser.id);

  return (
    <div className="p-4 pb-24 space-y-6">
      <header>
        <h1 className="text-3xl font-serif font-bold text-brand-text">My Dashboard</h1>
        <p className="text-gray-500">Welcome back, {currentUser.name.split(' ')[0]}!</p>
      </header>

      <ProfileCard user={currentUser} />

      <Card>
        <h3 className="text-xl font-bold font-serif text-brand-primary mb-4">My Journey</h3>
        <ul className="divide-y divide-gray-100">
          {userTransactions.map(t => {
            const isSent = t.fromId === currentUser.id;
            const otherMember = members.find(m => m.id === (isSent ? t.toId : t.fromId));
            return (
              <HistoryItem 
                key={t.id}
                icon={isSent ? HeartIcon : SparklesIcon}
                title={t.description}
                subtitle={`With ${otherMember?.name || 'Community Member'}`}
                value={`${isSent ? '-' : '+'} ${t.amount} I AMs`}
                color={isSent ? 'brand-error' : 'brand-secondary'}
              />
            );
          })}
          {engagements.map(e => (
             <HistoryItem 
                key={`e-${e.id}`}
                icon={CalendarDaysIcon}
                title={e.title}
                subtitle={e.type}
                color="gray-500"
              />
          ))}
        </ul>
      </Card>
    </div>
  );
};
