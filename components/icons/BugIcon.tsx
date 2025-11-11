
import React from 'react';

export const BugIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}>
    <rect width="8" height="14" x="8" y="6" rx="4" />
    <path d="M9 12h6" />
    <path d="M12 12v4" />
    <path d="m15 7-1-1" />
    <path d="m9 7 1-1" />
    <path d="m18 10 2-2" />
    <path d="m6 10-2-2" />
    <path d="m19 15-1 1" />
    <path d="m5 15 1 1" />
  </svg>
);
