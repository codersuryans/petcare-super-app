import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

// Replace this with your actual local IP address when testing on a physical device
const API_URL = 'http://192.168.1.6:5000/api'; 

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(null);
  const [userInfo, setUserInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const login = async (email, password) => {
    setIsLoading(true);
    try {
      const res = await axios.post(`${API_URL}/auth/login`, { email, password });
      setUserToken(res.data.token);
      setUserInfo(res.data);
      await AsyncStorage.setItem('userToken', res.data.token);
      await AsyncStorage.setItem('userInfo', JSON.stringify(res.data));
    } catch (e) {
      console.log(`Login error: ${e}`);
      alert(e.response?.data?.message || 'Login failed');
    }
    setIsLoading(false);
  };

  const register = async (name, email, password) => {
    setIsLoading(true);
    try {
      const res = await axios.post(`${API_URL}/auth/register`, { name, email, password });
      setUserToken(res.data.token);
      setUserInfo(res.data);
      await AsyncStorage.setItem('userToken', res.data.token);
      await AsyncStorage.setItem('userInfo', JSON.stringify(res.data));
    } catch (e) {
      console.log(`Register error: ${e}`);
      alert(e.response?.data?.message || 'Registration failed');
    }
    setIsLoading(false);
  };

  const logout = async () => {
    setIsLoading(true);
    setUserToken(null);
    setUserInfo(null);
    await AsyncStorage.removeItem('userToken');
    await AsyncStorage.removeItem('userInfo');
    setIsLoading(false);
  };

  const isLoggedIn = async () => {
    try {
      setIsLoading(true);
      let token = await AsyncStorage.getItem('userToken');
      let info = await AsyncStorage.getItem('userInfo');
      if (token) {
        setUserToken(token);
        setUserInfo(JSON.parse(info));
      }
      setIsLoading(false);
    } catch (e) {
      console.log(`isLogged in error ${e}`);
    }
  };

  useEffect(() => {
    isLoggedIn();
  }, []);

  return (
    <AuthContext.Provider value={{ login, logout, register, userToken, userInfo, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};
