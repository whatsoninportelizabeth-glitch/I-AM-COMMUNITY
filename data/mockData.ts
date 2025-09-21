
import { Member, Transaction, Engagement, Club, Business } from '../types';

export const members: Member[] = [
  { id: 1, name: 'Anya Sharma', age: 28, avatar: 'https://picsum.photos/seed/anya/200', iamsBalance: 520, skills: ['Reiki Healing', 'Yoga Instruction', 'Graphic Design'] },
  { id: 2, name: 'Ben Carter', age: 35, avatar: 'https://picsum.photos/seed/ben/200', iamsBalance: 350, skills: ['Organic Gardening', 'Permaculture Design', 'Carpentry'] },
  { id: 3, name: 'Chloe Davis', age: 42, avatar: 'https://picsum.photos/seed/chloe/200', iamsBalance: 780, skills: ['Sound Healing', 'Meditation Guide', 'Web Development'] },
  { id: 4, name: 'David Rodriguez', age: 25, avatar: 'https://picsum.photos/seed/david/200', iamsBalance: 210, skills: ['Music Therapy', 'Guitar Lessons', 'Event Photography'] },
  { id: 5, name: 'Eva Nguyen', age: 31, avatar: 'https://picsum.photos/seed/eva/200', iamsBalance: 600, skills: ['Vegan Cooking', 'Baking', 'Content Writing'] },
  { id: 6, name: 'Frank Miller', age: 55, avatar: 'https://picsum.photos/seed/frank/200', iamsBalance: 950, skills: ['Traditional Weaving', 'Storytelling', 'Mentorship'] },
  { id: 7, name: 'Grace Lee', age: 29, avatar: 'https://picsum.photos/seed/grace/200', iamsBalance: 450, skills: ['Herbalism', 'Natural Dyeing', 'Community Organizing'] },
  { id: 8, name: 'Henry Wilson', age: 38, avatar: 'https://picsum.photos/seed/henry/200', iamsBalance: 300, skills: ['Bike Repair', 'Sustainable Living Workshops', 'Public Speaking'] },
];

export const transactions: Transaction[] = [
  { id: 1, fromId: 1, toId: 2, amount: 25, description: 'Reiki Session', date: '2024-07-15' },
  { id: 2, fromId: 5, toId: 1, amount: 40, description: 'Graphic Design for Cafe', date: '2024-07-12' },
  { id: 3, fromId: 2, toId: 4, amount: 30, description: 'Fresh Vegetable Box', date: '2024-07-10' },
];

export const engagements: Engagement[] = [
  { id: 1, type: 'Workshop', title: 'Intro to Permaculture', date: '2024-06-20' },
  { id: 2, type: 'Volunteer', title: 'Beach Cleanup with SANCOB', date: '2024-06-15' },
  { id: 3, type: 'Purchase', title: 'Organic Produce from Bay Seeds', date: '2024-06-12' },
  { id: 4, type: 'Event', title: 'Community Drum Circle', date: '2024-06-05' },
];

export const businesses: Business[] = [
    { id: 'b1', name: 'Zenith Wellness', category: 'I AM WELL', subCategory: 'Natural Healing', offerings: ['Reiki', 'Acupuncture', 'Massage Therapy'], communityStory: 'A sanctuary for mind and body alignment.', reviews: [{id: 1, authorId: 2, text: 'Absolutely transformative!', rating: 5}] },
    { id: 'b2', name: 'Kind Kitchen', category: 'I AM NOURISHED', subCategory: 'Vegan Restaurants', offerings: ['Plant-based meals', 'Fresh Juices', 'Cooking Workshops'], communityStory: 'Nourishing the community with conscious, compassionate food.', reviews: [{id: 1, authorId: 1, text: 'The best vegan burger in town.', rating: 5}] },
    { id: 'b3', name: 'Bay Seeds Project', category: 'I AM GROWN', subCategory: 'Organic Farmers', offerings: ['Weekly Veggie Boxes', 'Seedlings', 'Organic Compost'], communityStory: 'Growing food and community from the ground up.', reviews: [{id: 1, authorId: 4, text: 'So fresh and delicious.', rating: 5}] },
    { id: 'b4', name: 'SANCOB Penguins PE', category: 'I AM CONNECTED', subCategory: 'Charities', offerings: ['Volunteer Opportunities', 'Adopt-a-Penguin Program', 'Educational Tours'], communityStory: 'Dedicated to the rescue and rehabilitation of seabirds.', reviews: [{id: 1, authorId: 3, text: 'A wonderful cause to support.', rating: 5}]},
    { id: 'b5', name: 'Green Leaf Collective', category: 'I AM CONSCIOUS', subCategory: 'Licensed Clubs', offerings: ['Artisanal Strains', 'CBD Oils', 'Educational Seminars'], communityStory: 'Promoting responsible and educated cannabis use.', reviews: [{id: 1, authorId: 5, text: 'Knowledgeable staff and great products.', rating: 5}],
      events: [{id: 1, name: 'Cannabis Cultivation 101', date: '2024-08-15', description: 'Learn the basics of growing your own medicine.'}],
      blogs: [{id: 1, title: 'The Benefits of CBD', author: 'Dr. Anya Sharma', content: 'Exploring the therapeutic properties of cannabidiol...'}]
    },
];

export const clubs: Club[] = [
  { id: 'rainbow', name: 'Rainbow Village', purpose: 'Fostering sustainable living, urban gardening, and eco-consciousness through hands-on community projects.', color: 'green-500', members: [2, 7, 8], 
    projects: [
        { id: 'p1', name: 'Rainbow Village Garden', description: 'Our flagship community garden.', members: [2, 7], businesses: ['b3'] },
        { id: 'p2', name: 'Bay Seeds Project', description: 'A local initiative for seed saving and distribution.', members: [2, 8], businesses: ['b3'] },
    ]
  },
  { id: 'expression', name: 'Expression', purpose: 'A collective for artists, musicians, and creators to collaborate, share, and inspire through creative workshops and events.', color: 'purple-500', members: [4, 1, 6] },
  { id: 'healing', name: 'Healing', purpose: 'A safe space for exploring holistic and alternative wellness practices, from energy healing to mindful meditation.', color: 'blue-500', members: [1, 3] },
  { id: 'empowerment', name: 'Empowerment', purpose: 'Dedicated to personal and collective growth through skill-sharing, education, and mutual support.', color: 'yellow-500', members: [6, 8, 5],
    subClubs: [
        { id: 'bookclub', name: 'Book Club', purpose: 'Exploring literature that expands our minds and hearts.', color: 'yellow-600', members: [5, 6] }
    ]
  },
  { id: 'ark', name: 'Ark Club', purpose: 'Championing animal welfare and conservation through volunteer efforts and awareness campaigns.', color: 'orange-500', members: [3, 4] },
];

export const currentUser: Member = members[0];
