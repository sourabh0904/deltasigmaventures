const STORAGE_KEY = 'userflow_db';

const initialData = [
  {
    "id": "1",
    "firstName": "Sourabh",
    "lastName": "Patidar",
    "email": "patidarsourabh687@gmail.com",
    "phone": "846-103-3880"
  },
  {
    "id": "2",
    "firstName": "Harshit",
    "lastName": "Patidar",
    "email": "harshit@gmail.com",
    "phone": "123-456-7890"
  }
];

const getStore = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
    return initialData;
  }
  return JSON.parse(stored);
};

const setStore = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

// Simulate Async API delays
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  get: async (url) => {
    await delay();
    const users = getStore();
    if (url === '/users') {
      return { data: users };
    }
    // Handle single user get
    const id = url.split('/').pop();
    const user = users.find(u => u.id === id);
    return { data: user };
  },
  
  post: async (url, data) => {
    await delay();
    const users = getStore();
    const newUser = { ...data, id: Date.now().toString() };
    users.push(newUser);
    setStore(users);
    return { data: newUser };
  },
  
  put: async (url, data) => {
    await delay();
    const id = url.split('/').pop();
    let users = getStore();
    users = users.map(u => u.id === id ? { ...data, id } : u); // Keep ID
    setStore(users);
    return { data };
  },
  
  delete: async (url) => {
    await delay();
    const id = url.split('/').pop();
    let users = getStore();
    users = users.filter(u => u.id !== id);
    setStore(users);
    return { data: {} };
  }
};
