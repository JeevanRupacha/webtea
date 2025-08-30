export interface User {
  id: number;
  email: string;
  password: string;
  name: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface Tea {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  origin: string;
  imageUrl?: string;
  stock: number;
  rating: number;
  createdAt: string;
}

export interface NewUser {
  email: string;
  password: string;
  name: string;
  role?: 'user' | 'admin';
}

export interface NewTea {
  name: string;
  description: string;
  price: number;
  category: string;
  origin: string;
  imageUrl?: string;
  stock?: number;
  rating?: number;
}

// In-memory storage for development
let teasData: Tea[] = [];
const usersData: User[] = [];

// Load tea data from JSON file
async function loadTeaData(): Promise<Tea[]> {
  try {
    const response = await fetch('/data/teas.json');
    if (!response.ok) {
      throw new Error('Failed to load tea data');
    }
    const data = await response.json();
    return data.map((tea: Tea) => ({
      ...tea,
      createdAt: tea.createdAt || new Date().toISOString(),
    }));
  } catch (error) {
    console.error('Error loading tea data:', error);
    // Fallback to default data if JSON loading fails
    return [
      {
        id: 1,
        name: "Ilam Black Tea changed",
        description: "Premium black tea from the Ilam region with rich, full-bodied flavor",
        price: 25.99,
        category: "Black Tea",
        origin: "Ilam, Nepal",
        imageUrl: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&h=500&fit=crop&crop=center",
        stock: 50,
        rating: 4.8,
        createdAt: new Date().toISOString(),
      },
      {
        id: 2,
        name: "Darjeeling Green",
        description: "Fresh green tea with delicate flavors and subtle sweetness",
        price: 22.99,
        category: "Green Tea",
        origin: "Darjeeling, Nepal",
        imageUrl: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=500&fit=crop&crop=center",
        stock: 35,
        rating: 4.6,
        createdAt: new Date().toISOString(),
      },
      {
        id: 3,
        name: "Himalayan White",
        description: "Rare white tea from high altitudes with delicate floral notes",
        price: 35.99,
        category: "White Tea",
        origin: "Himalayan Region",
        imageUrl: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=500&h=500&fit=crop&crop=center",
        stock: 20,
        rating: 4.9,
        createdAt: new Date().toISOString(),
      },
      {
        id: 4,
        name: "Nepal Oolong changed",
        description: "Semi-oxidized tea with complex flavors and smooth finish",
        price: 28.99,
        category: "Oolong Tea",
        origin: "Eastern Nepal",
        imageUrl: "https://images.unsplash.com/photo-1563822249366-3c3b5c4c8c8c?w=500&h=500&fit=crop&crop=center",
        stock: 30,
        rating: 4.7,
        createdAt: new Date().toISOString(),
      },
    ];
  }
}

// Initialize tea data
let isTeaDataLoaded = false;

// Tea functions
export async function getTeas(): Promise<Tea[]> {
  if (!isTeaDataLoaded) {
    teasData = await loadTeaData();
    isTeaDataLoaded = true;
  }
  return teasData;
}

export async function findTeaById(id: number): Promise<Tea | undefined> {
  const teas = await getTeas();
  return teas.find(tea => tea.id === id);
}

export async function createTea(teaData: NewTea): Promise<Tea> {
  const teas = await getTeas();
  const newTea: Tea = {
    id: teas.length > 0 ? Math.max(...teas.map(t => t.id)) + 1 : 1,
    ...teaData,
    stock: teaData.stock || 0,
    rating: teaData.rating || 0,
    createdAt: new Date().toISOString(),
  };
  teasData.push(newTea);
  return newTea;
}

export async function searchTeas(query: string): Promise<Tea[]> {
  const teas = await getTeas();
  const lowerQuery = query.toLowerCase();
  return teas.filter(tea => 
    tea.name.toLowerCase().includes(lowerQuery) ||
    tea.description.toLowerCase().includes(lowerQuery) ||
    tea.category.toLowerCase().includes(lowerQuery) ||
    tea.origin.toLowerCase().includes(lowerQuery)
  );
}

// User functions
export function getUsers(): User[] {
  return usersData;
}

export function findUserByEmail(email: string): User | undefined {
  return usersData.find(user => user.email === email);
}

export function findUserById(id: number): User | undefined {
  return usersData.find(user => user.id === id);
}

export function createUser(userData: NewUser): User {
  const newUser: User = {
    id: usersData.length > 0 ? Math.max(...usersData.map(u => u.id)) + 1 : 1,
    ...userData,
    role: userData.role || 'user',
    createdAt: new Date().toISOString(),
  };
  usersData.push(newUser);
  return newUser;
}
