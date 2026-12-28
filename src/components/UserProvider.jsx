import React from 'react'
import { createContext } from 'react'
import { useState, useEffect } from 'react';
import Aos from 'aos'
import 'aos/dist/aos.css';

const Usercontext= createContext();
function UserProvider({children, value}) {
  useEffect(() => {
    Aos.init({
      duration: 500,
    });
  }, []);
  const contextValue = {
    refresh: () => Aos.refresh(),
  };
  const SECTIONS_DATA = [
    { id: 'home', title: 'Home' },
    { id: 'about', title: 'About' },
    { id: 'skill', title: 'Skills' },
    { id: 'project', title: 'Projects' },
    { id: 'contact', title: 'Contact' }, // 5th section
  ];

    
  return (
    <Usercontext.Provider value={value}>
        {children}
    </Usercontext.Provider>
  )
}

export  {UserProvider, Usercontext}