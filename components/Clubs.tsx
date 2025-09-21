
import React, { useState } from 'react';
import { Club, Project } from '../types';
import { members as allMembers } from '../data/mockData';
import { Card } from './common/Card';
import { ArrowLeftIcon } from '@heroicons/react/24/solid';

interface ClubsProps {
  clubs: Club[];
}

const ClubCard: React.FC<{ club: Club; onClick: () => void }> = ({ club, onClick }) => (
  <Card onClick={onClick} className={`cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-l-8 border-${club.color}`}>
    <h3 className={`text-2xl font-bold font-serif text-brand-primary`}>{club.name}</h3>
    <p className="text-gray-600 mt-2">{club.purpose}</p>
    <div className="flex -space-x-2 mt-4">
        {club.members.slice(0, 5).map(memberId => {
            const member = allMembers.find(m => m.id === memberId);
            return member ? <img key={member.id} src={member.avatar} alt={member.name} className="h-10 w-10 rounded-full border-2 border-white"/> : null;
        })}
        {club.members.length > 5 && <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-bold text-gray-600 border-2 border-white">+{club.members.length - 5}</div>}
    </div>
  </Card>
);

const ProjectCard: React.FC<{project: Project}> = ({ project }) => (
    <div className="bg-green-50 p-4 rounded-lg border border-green-200">
        <h4 className="font-bold text-green-800">{project.name}</h4>
        <p className="text-sm text-green-700 mt-1">{project.description}</p>
    </div>
)

const ClubDetailView: React.FC<{ club: Club; onBack: () => void }> = ({ club, onBack }) => (
  <div className="p-4">
    <button onClick={onBack} className="flex items-center text-brand-secondary font-bold mb-4">
      <ArrowLeftIcon className="h-5 w-5 mr-2" />
      Back to Clubs
    </button>
    <Card className={`border-t-8 border-${club.color}`}>
        <h2 className="text-3xl font-bold font-serif text-brand-primary">{club.name}</h2>
        <p className="text-gray-600 my-4 text-lg">{club.purpose}</p>

        <h3 className="text-xl font-bold font-serif mt-6 mb-3 text-brand-text">Members</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {club.members.map(memberId => {
                const member = allMembers.find(m => m.id === memberId);
                if (!member) return null;
                return (
                    <div key={member.id} className="text-center">
                        <img src={member.avatar} alt={member.name} className="h-20 w-20 rounded-full mx-auto border-4 border-white shadow"/>
                        <p className="mt-2 font-semibold text-sm">{member.name}</p>
                    </div>
                )
            })}
        </div>
        {club.projects && club.projects.length > 0 && (
             <div className="mt-8">
                <h3 className="text-xl font-bold font-serif mb-3 text-brand-text">Projects</h3>
                <div className="space-y-3">
                    {club.projects.map(p => <ProjectCard key={p.id} project={p} />)}
                </div>
            </div>
        )}
        {club.subClubs && club.subClubs.length > 0 && (
             <div className="mt-8">
                <h3 className="text-xl font-bold font-serif mb-3 text-brand-text">Sub-Clubs</h3>
                <div className="space-y-3">
                    {club.subClubs.map(sc => (
                         <Card key={sc.id} className={`border-l-4 border-${sc.color}`}>
                            <h4 className="font-bold">{sc.name}</h4>
                            <p className="text-sm text-gray-600">{sc.purpose}</p>
                         </Card>
                    ))}
                </div>
            </div>
        )}
    </Card>
  </div>
);


export const Clubs: React.FC<ClubsProps> = ({ clubs }) => {
  const [selectedClub, setSelectedClub] = useState<Club | null>(null);

  if (selectedClub) {
    return <ClubDetailView club={selectedClub} onBack={() => setSelectedClub(null)} />;
  }

  return (
    <div className="p-4 pb-24 space-y-6">
      <header>
        <h1 className="text-3xl font-serif font-bold text-brand-text">Community Clubs</h1>
        <p className="text-gray-500">Find your tribe and connect with like-minded people.</p>
      </header>
      <div className="space-y-4">
        {clubs.map(club => (
          <ClubCard key={club.id} club={club} onClick={() => setSelectedClub(club)} />
        ))}
      </div>
    </div>
  );
};
