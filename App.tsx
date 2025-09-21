
import React, { useState, useCallback } from 'react';
import { View, Member, Transaction } from './types';
import { members as initialMembers, transactions as initialTransactions, engagements, clubs, businesses, currentUser } from './data/mockData';
import { BottomNav } from './components/BottomNav';
import { Dashboard } from './components/Dashboard';
import { Clubs } from './components/Clubs';
import { Marketplace } from './components/Marketplace';
import { Modal } from './components/common/Modal';

const LogTransactionForm: React.FC<{
  currentUser: Member;
  members: Member[];
  onLog: (transaction: Omit<Transaction, 'id' | 'date'>) => void;
  onClose: () => void;
}> = ({ currentUser, members, onLog, onClose }) => {
  const [toId, setToId] = useState<string>('');
  const [amount, setAmount] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const otherMembers = members.filter(m => m.id !== currentUser.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (toId && amount && description) {
      onLog({
        fromId: currentUser.id,
        toId: parseInt(toId, 10),
        amount: parseInt(amount, 10),
        description,
      });
      onClose();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="recipient" className="block text-sm font-bold text-gray-700 mb-1">Recipient</label>
        <select
          id="recipient"
          value={toId}
          onChange={(e) => setToId(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary"
        >
          <option value="" disabled>Select a member</option>
          {otherMembers.map(m => (
            <option key={m.id} value={m.id}>{m.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="amount" className="block text-sm font-bold text-gray-700 mb-1">Amount (I AMs)</label>
        <input
          type="number"
          id="amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary"
          placeholder="e.g., 50"
        />
      </div>
      <div>
        <label htmlFor="description" className="block text-sm font-bold text-gray-700 mb-1">For (Service/Goods)</label>
        <input
          type="text"
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary"
          placeholder="e.g., Yoga Class"
        />
      </div>
      <div className="flex justify-end pt-4">
        <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600">Cancel</button>
        <button type="submit" className="px-6 py-2 bg-brand-primary text-white font-bold rounded-lg shadow hover:bg-brand-primary/90 transition">
          Log Exchange
        </button>
      </div>
    </form>
  );
};

const App: React.FC = () => {
  const [view, setView] = useState<View>('DASHBOARD');
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);

  const handleSetView = useCallback((newView: View) => {
      window.scrollTo(0, 0);
      setView(newView);
  }, []);

  const handleLogTransaction = useCallback((newTransaction: Omit<Transaction, 'id' | 'date'>) => {
    setTransactions(prev => [
        ...prev,
        {
            ...newTransaction,
            id: prev.length + 1,
            date: new Date().toISOString().split('T')[0],
        }
    ]);

    setMembers(prevMembers => prevMembers.map(member => {
        if (member.id === newTransaction.fromId) {
            return { ...member, iamsBalance: member.iamsBalance - newTransaction.amount };
        }
        if (member.id === newTransaction.toId) {
            return { ...member, iamsBalance: member.iamsBalance + newTransaction.amount };
        }
        return member;
    }));
  }, []);
  
  const updatedCurrentUser = members.find(m => m.id === currentUser.id) || currentUser;

  const renderView = () => {
    switch (view) {
      case 'DASHBOARD':
        return <Dashboard currentUser={updatedCurrentUser} transactions={transactions} engagements={engagements} />;
      case 'CLUBS':
        return <Clubs clubs={clubs} />;
      case 'MARKETPLACE':
        return <Marketplace businesses={businesses} skilledMembers={members} />;
      default:
        return <Dashboard currentUser={updatedCurrentUser} transactions={transactions} engagements={engagements} />;
    }
  };

  return (
    <div className="min-h-screen bg-brand-background">
      <main>
        {renderView()}
      </main>
      <BottomNav activeView={view} setView={handleSetView} />
      <Modal 
        isOpen={view === 'LOG_TRANSACTION'} 
        onClose={() => setView('DASHBOARD')}
        title="Log a New Exchange"
      >
        <LogTransactionForm 
            currentUser={updatedCurrentUser}
            members={members}
            onLog={handleLogTransaction}
            onClose={() => setView('DASHBOARD')}
        />
      </Modal>
    </div>
  );
};

export default App;
