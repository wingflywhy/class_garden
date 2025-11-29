import React, { useState } from 'react';
import { Plus } from 'lucide-react';

interface AddStudentCardProps {
  onAdd: (name: string) => void;
}

export const AddStudentCard: React.FC<AddStudentCardProps> = ({ onAdd }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onAdd(name.trim());
      setName('');
      setIsAdding(false);
    }
  };

  if (isAdding) {
    return (
      <form 
        onSubmit={handleSubmit}
        className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-2xl border-2 border-dashed border-blue-300 h-full min-h-[240px]"
      >
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name..."
          autoFocus
          className="w-full text-center mb-4 px-3 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <div className="flex space-x-2">
          <button 
            type="submit" 
            className="px-3 py-1 bg-blue-500 text-white text-sm rounded-md hover:bg-blue-600"
          >
            Add
          </button>
          <button 
            type="button" 
            onClick={() => setIsAdding(false)}
            className="px-3 py-1 bg-gray-200 text-gray-700 text-sm rounded-md hover:bg-gray-300"
          >
            Cancel
          </button>
        </div>
      </form>
    );
  }

  return (
    <button
      onClick={() => setIsAdding(true)}
      className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300 hover:border-blue-400 hover:bg-blue-50 transition-all duration-200 cursor-pointer h-full min-h-[240px] group"
    >
      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-3 group-hover:scale-110 transition-transform">
        <Plus className="w-6 h-6 text-gray-400 group-hover:text-blue-500" />
      </div>
      <span className="text-gray-500 font-medium group-hover:text-blue-600">Add Student</span>
    </button>
  );
};
