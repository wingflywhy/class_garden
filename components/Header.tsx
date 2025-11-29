import React from 'react';
import { Sprout, Bot, Settings, Check, Volume2, VolumeX } from 'lucide-react';
import { ThemeType, ThemeConfig } from '../types';

interface HeaderProps {
  currentTheme: ThemeType;
  className: string;
  onToggleTheme: () => void;
  themeConfig: ThemeConfig;
  isEditMode: boolean;
  onToggleEditMode: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  currentTheme, 
  className, 
  onToggleTheme, 
  themeConfig,
  isEditMode,
  onToggleEditMode,
  isMuted,
  onToggleMute
}) => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo & Class Name Area */}
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg transition-colors duration-300 ${themeConfig.colors.bg}`}>
            {currentTheme === 'garden' ? (
                <Sprout className={`w-6 h-6 ${themeConfig.colors.text}`} />
            ) : (
                <Bot className={`w-6 h-6 ${themeConfig.colors.text}`} />
            )}
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-800 leading-tight">
              {className || 'ClassGarden'}
            </h1>
            {isEditMode && <span className="text-xs font-bold text-amber-500 uppercase tracking-wide">Edit Mode</span>}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          
          {/* Mute Toggle */}
           <button
            onClick={onToggleMute}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>

          <div className="h-6 w-px bg-gray-300 hidden sm:block"></div>

          {/* Theme Toggler */}
          {!isEditMode && (
            <button
              onClick={onToggleTheme}
              className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors text-sm font-medium text-gray-700"
            >
              <span>{currentTheme === 'garden' ? '🌿' : '🤖'}</span>
              <span className="hidden md:inline">{currentTheme === 'garden' ? 'Garden' : 'Cyber'}</span>
            </button>
          )}

          {/* Edit Mode Toggle */}
          <button
            onClick={onToggleEditMode}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-200 shadow-sm border ${
              isEditMode 
                ? 'bg-amber-100 border-amber-200 text-amber-800 hover:bg-amber-200' 
                : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            {isEditMode ? <Check className="w-4 h-4" /> : <Settings className="w-4 h-4" />}
            <span className="text-sm font-semibold">{isEditMode ? 'Done' : 'Manage'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};