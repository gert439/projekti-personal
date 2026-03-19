import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  useEffect(() => {
    loadUser();
    loadRecentlyViewed();
  }, []);

  const loadUser = async () => {
    try {
      const savedUser = await AsyncStorage.getItem('user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch (error) {
      console.error('Error loading user:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    // Simulim i login-it
    const mockUser = {
      id: 1,
      name: 'John Doe',
      email: email,
      avatar: 'https://i.pravatar.cc/150?img=1',
      memberSince: '2024-01-01',
      orders: [
        { id: 1001, date: '2024-02-15', total: 1299, status: 'delivered' },
        { id: 1002, date: '2024-03-10', total: 899, status: 'shipped' }
      ],
      addresses: [
        { id: 1, type: 'home', address: '123 Main St, New York, NY 10001', default: true },
        { id: 2, type: 'work', address: '456 Business Ave, New York, NY 10002', default: false }
      ],
      paymentMethods: [
        { id: 1, type: 'visa', last4: '4242', default: true },
        { id: 2, type: 'mastercard', last4: '8888', default: false }
      ]
    };

    setUser(mockUser);
    await AsyncStorage.setItem('user', JSON.stringify(mockUser));
    return true;
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem('user');
  };

  const addToRecentlyViewed = (product) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== product.id);
      const updated = [product, ...filtered].slice(0, 10);
      AsyncStorage.setItem('recentlyViewed', JSON.stringify(updated));
      return updated;
    });
  };

  const loadRecentlyViewed = async () => {
    try {
      const saved = await AsyncStorage.getItem('recentlyViewed');
      if (saved) {
        setRecentlyViewed(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Error loading recently viewed:', error);
    }
  };

  return (
    <UserContext.Provider value={{
      user,
      loading,
      recentlyViewed,
      login,
      logout,
      addToRecentlyViewed
    }}>
      {children}
    </UserContext.Provider>
  );
};