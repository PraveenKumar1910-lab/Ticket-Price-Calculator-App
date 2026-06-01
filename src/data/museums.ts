import { Museum } from '../types';

export const museums: Museum[] = [
  {
    id: 'national-history',
    name: 'National History Museum',
    image: 'https://images.pexels.com/photos/11769854/pexels-photo-11769854.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'Explore millions of years of Earth\'s history through stunning exhibits and interactive displays.',
    adultPrice: 25,
    childPrice: 12,
    seniorPrice: 18,
  },
  {
    id: 'art-gallery',
    name: 'Metropolitan Art Gallery',
    image: 'https://images.pexels.com/photos/18335892/pexels-photo-18335892.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'Home to masterpieces spanning 5,000 years of world culture, from prehistory to the present.',
    adultPrice: 30,
    childPrice: 15,
    seniorPrice: 22,
  },
  {
    id: 'science-center',
    name: 'Science Discovery Center',
    image: 'https://images.pexels.com/photos/27063879/pexels-photo-27063879.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'Interactive science exhibits, planetarium shows, and hands-on experiments for all ages.',
    adultPrice: 22,
    childPrice: 10,
    seniorPrice: 16,
  },
  {
    id: 'heritage-museum',
    name: 'Cultural Heritage Museum',
    image: 'https://images.pexels.com/photos/32903530/pexels-photo-32903530.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'Discover the rich cultural heritage with artifacts and exhibitions from around the world.',
    adultPrice: 20,
    childPrice: 8,
    seniorPrice: 14,
  },
];
