
import React, { useState, useMemo } from 'react';
import { Business, BusinessCategory, Member } from '../types';
import { Card } from './common/Card';
import { ArrowLeftIcon, StarIcon, ChatBubbleBottomCenterTextIcon } from '@heroicons/react/24/solid';
import { members } from '../data/mockData';

interface MarketplaceProps {
  businesses: Business[];
  skilledMembers: Member[];
}

const CATEGORIES: BusinessCategory[] = ['I AM WELL', 'I AM NOURISHED', 'I AM GROWN', 'I AM CONNECTED', 'I AM CONSCIOUS', 'I AM SKILLED'];
const CATEGORY_COLORS: Record<BusinessCategory, string> = {
    'I AM WELL': 'bg-blue-100 text-blue-800',
    'I AM NOURISHED': 'bg-orange-100 text-orange-800',
    'I AM GROWN': 'bg-green-100 text-green-800',
    'I AM CONNECTED': 'bg-purple-100 text-purple-800',
    'I AM CONSCIOUS': 'bg-indigo-100 text-indigo-800',
    'I AM SKILLED': 'bg-yellow-100 text-yellow-800',
}

const BusinessCard: React.FC<{item: Business | Member, category: BusinessCategory, onClick: () => void}> = ({ item, category, onClick }) => (
    <Card onClick={onClick} className="cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
        <h3 className="text-xl font-bold font-serif text-brand-primary">{item.name}</h3>
        <div className="flex items-center mt-2">
            <span className={`text-xs font-bold px-2 py-1 rounded-full ${CATEGORY_COLORS[category]}`}>{category}</span>
        </div>
        {'skills' in item ? (
            <p className="text-gray-600 mt-2 text-sm">Skills: {item.skills.join(', ')}</p>
        ) : (
            <p className="text-gray-600 mt-2 text-sm">{item.offerings.join(', ')}</p>
        )}
    </Card>
);

const BusinessDetailView: React.FC<{item: Business, onBack: () => void}> = ({ item, onBack }) => (
    <div className="p-4">
        <button onClick={onBack} className="flex items-center text-brand-secondary font-bold mb-4">
            <ArrowLeftIcon className="h-5 w-5 mr-2" />
            Back to Marketplace
        </button>
        <Card>
            <span className={`text-sm font-bold px-3 py-1 rounded-full ${CATEGORY_COLORS[item.category]}`}>{item.category}</span>
            <h2 className="text-3xl font-bold font-serif text-brand-primary mt-2">{item.name}</h2>
            <p className="text-lg text-gray-600 mt-4 italic">"{item.communityStory}"</p>

            <div className="mt-6">
                <h3 className="text-xl font-bold font-serif text-brand-text mb-2">Offerings</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                    {item.offerings.map((offering, i) => <li key={i}>{offering}</li>)}
                </ul>
            </div>
            
            <div className="mt-6">
                 <h3 className="text-xl font-bold font-serif text-brand-text mb-3">Appreciation Wall</h3>
                 <div className="space-y-4">
                    {item.reviews.map(review => {
                        const author = members.find(m => m.id === review.authorId);
                        return (
                             <div key={review.id} className="bg-gray-50 p-4 rounded-lg border">
                                 <div className="flex items-center">
                                    {Array.from({length: 5}).map((_, i) => <StarIcon key={i} className={`h-5 w-5 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`}/>)}
                                 </div>
                                 <p className="text-gray-700 mt-2">"{review.text}"</p>
                                 <p className="text-sm text-gray-500 mt-2 font-semibold">- {author?.name || 'Community Member'}</p>
                             </div>
                        )
                    })}
                 </div>
            </div>
        </Card>
    </div>
);


export const Marketplace: React.FC<MarketplaceProps> = ({ businesses, skilledMembers }) => {
  const [selectedCategory, setSelectedCategory] = useState<BusinessCategory | null>(null);
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);

  const filteredItems = useMemo(() => {
    if (!selectedCategory) return [];
    if (selectedCategory === 'I AM SKILLED') return skilledMembers;
    return businesses.filter(b => b.category === selectedCategory);
  }, [selectedCategory, businesses, skilledMembers]);

  if (selectedBusiness) {
    return <BusinessDetailView item={selectedBusiness} onBack={() => setSelectedBusiness(null)} />;
  }
  
  return (
    <div className="p-4 pb-24 space-y-6">
      <header>
        <h1 className="text-3xl font-serif font-bold text-brand-text">Local Marketplace</h1>
        <p className="text-gray-500">Discover conscious businesses and skilled community members.</p>
      </header>

      <div>
        <h2 className="font-bold mb-3">Categories</h2>
        <div className="grid grid-cols-2 gap-3">
          {CATEGORIES.map(cat => (
            <button 
              key={cat} 
              onClick={() => setSelectedCategory(cat)}
              className={`p-4 rounded-lg font-bold text-left transition-all ${
                selectedCategory === cat ? `${CATEGORY_COLORS[cat]} ring-2 ring-offset-2 ring-yellow-500` : 'bg-white shadow-sm hover:shadow-md'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
      
      {selectedCategory && (
        <div>
            <h2 className="text-2xl font-serif font-bold text-brand-text mb-4">{selectedCategory}</h2>
            <div className="space-y-4">
                {filteredItems.map(item => 'skills' in item ? (
                     <Card key={item.id}>
                        <h3 className="text-xl font-bold font-serif text-brand-primary">{item.name}</h3>
                         <p className="text-gray-600 mt-2 text-sm">Skills: {item.skills.join(', ')}</p>
                     </Card>
                ) : (
                    <BusinessCard key={item.id} item={item} category={item.category} onClick={() => setSelectedBusiness(item)} />
                ))}

                {filteredItems.length === 0 && <p className="text-gray-500 text-center py-4">No listings in this category yet.</p>}
            </div>
        </div>
      )}

    </div>
  );
};
