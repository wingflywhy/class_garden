import React, { memo } from 'react';
import { Award, X } from 'lucide-react';
import { Student, ThemeConfig } from '../types';
import { MAX_LEVEL } from '../constants';

interface StudentCardProps {
  student: Student;
  theme: ThemeConfig;
  isEditMode: boolean;
  onProgress: (id: string) => void;
  onDelete: (id: string) => void;
  onRename: (id: string, newName: string) => void;
}

export const StudentCard: React.FC<StudentCardProps> = memo(({ 
  student, 
  theme, 
  isEditMode, 
  onProgress,
  onDelete,
  onRename
}) => {
  const progressPercentage = ((student.level) / MAX_LEVEL) * 100;
  // Ensure we don't exceed the array bounds if level is somehow higher than images available
  const currentImage = theme.images[Math.min(student.level, theme.images.length - 1)];

  // Handler for interaction
  const handleClick = () => {
    if (!isEditMode) {
      onProgress(student.id);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`group relative flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden select-none
        ${!isEditMode ? 'cursor-pointer hover:shadow-xl hover:-translate-y-1 active:scale-95 transition-all duration-300' : 'cursor-default'}
      `}
    >
      {/* Decorative Background Gradient (Only in Play Mode) */}
      {!isEditMode && (
        <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${theme.colors.bg}`} />
      )}

      {/* Edit Mode: Delete Button */}
      {isEditMode && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            if(window.confirm(`Remove ${student.name}?`)) onDelete(student.id);
          }}
          className="absolute -top-2 -right-2 p-2 bg-red-100 text-red-600 rounded-bl-xl hover:bg-red-500 hover:text-white transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>
      )}

      {/* Badge Counter */}
      <div className={`absolute top-4 ${isEditMode ? 'left-4' : 'right-4'} flex items-center space-x-1 bg-gray-50 px-2 py-1 rounded-full border border-gray-200 z-10`}>
        <Award className={`w-4 h-4 ${theme.colors.text}`} />
        <span className="text-xs font-bold text-gray-600">{student.badges}</span>
      </div>

      {/* Main Image Avatar */}
      {/* Increased size to w-32 h-32 for better visibility of detailed sprites */}
      <div className={`mb-6 mt-2 relative w-32 h-32 flex items-center justify-center transition-transform duration-300 ${!isEditMode && 'group-hover:scale-110'}`}>
         <img 
            src={currentImage} 
            alt="Rank Status"
            className="w-full h-full object-contain filter drop-shadow-sm"
            draggable={false}
         />
      </div>

      {/* Student Name (Editable in Edit Mode) */}
      {isEditMode ? (
        <input 
          type="text"
          value={student.name}
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => onRename(student.id, e.target.value)}
          className="text-lg font-bold text-gray-800 mb-4 text-center w-full border-b-2 border-gray-200 focus:border-blue-500 outline-none bg-transparent"
        />
      ) : (
        <h3 className="text-lg font-bold text-gray-800 mb-4">{student.name}</h3>
      )}

      {/* Progress Bar Container */}
      <div className={`w-full relative ${isEditMode ? 'opacity-50 grayscale' : ''}`}>
        <div className="flex justify-between text-xs text-gray-400 mb-1 font-medium">
          <span>Stage {student.level}</span>
          <span>Goal {MAX_LEVEL}</span>
        </div>
        
        <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ease-out ${theme.colors.bar}`}
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>
      
      {/* Tap hint (Only in Play Mode) */}
      {!isEditMode && (
        <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity text-xs font-medium text-gray-400">
          Click to grow
        </div>
      )}
    </div>
  );
});

StudentCard.displayName = 'StudentCard';