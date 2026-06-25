import React from 'react';
import { Plus } from 'lucide-react';
import RippleButton from './RippleButton.jsx';

const FloatingActionButton = ({ onClick, ...props }) => {
  return (
    <RippleButton
      onClick={onClick}
      className="fixed bottom-8 right-8 z-40 p-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full shadow-lg shadow-indigo-600/30 hover:scale-110 active:scale-95 transition-all duration-200"
      title="Create New Task"
      {...props}
    >
      <Plus className="w-6 h-6 text-white" />
    </RippleButton>
  );
};

export default FloatingActionButton;
// 
