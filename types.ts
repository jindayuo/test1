export interface Pet {
  id: string;
  name: string;
  category: 'Dog' | 'Cat';
  breed: string;
  age: string;
  distance: string;
  gender: 'Male' | 'Female';
  weight: string;
  health: string;
  description: string;
  image: string;
  shelter: {
    name: string;
    location: string;
    avatar: string;
  };
  traits: string[];
}

export interface Message {
  id: string;
  sender: string;
  isOfficial?: boolean;
  avatar: string;
  time: string;
  preview: string;
  type?: 'default' | 'update' | 'match' | 'visit';
  unread?: boolean;
}