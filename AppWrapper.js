import React from 'react';
import App from './App';
import { ThemeProvider } from './src/context/ThemeContext';

/**
 * AppWrapper component that provides the ThemeContext to the entire app
 */
const AppWrapper = () => {
  return (
    <ThemeProvider>
      <App />
    </ThemeProvider>
  );
};

export default AppWrapper;
