import React, { useState, useEffect, useCallback, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Student, ThemeType } from './types';
import { THEMES, MAX_LEVEL, SOUND_URLS } from './constants';
import { 
  generateInitialStudents, 
  loadStudents, 
  saveStudents, 
  loadClassName, 
  saveClassName,
  loadMuteState,
  saveMuteState
} from './utils/data';
import { StudentCard } from './components/StudentCard';
import { AddStudentCard } from './components/AddStudentCard';
import { Header } from './components/Header';
import { WelcomeScreen } from './components/WelcomeScreen';

const App: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [className, setClassName] = useState<string | null>(null);
  const [currentTheme, setCurrentTheme] = useState<ThemeType>('garden');
  const [isEditMode, setIsEditMode] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Audio References
  const growAudioRef = useRef<HTMLAudioElement | null>(null);
  const levelUpAudioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize Data
  useEffect(() => {
    // Initialize Audio with error handling and preloading
    try {
      growAudioRef.current = new Audio(SOUND_URLS.GROW);
      growAudioRef.current.preload = 'auto';
      growAudioRef.current.volume = 0.6; // Slightly softer pop

      levelUpAudioRef.current = new Audio(SOUND_URLS.LEVEL_UP);
      levelUpAudioRef.current.preload = 'auto';
      levelUpAudioRef.current.volume = 0.5;
    } catch (e) {
      console.warn("Audio initialization failed:", e);
    }
    
    // Load Mute State
    setIsMuted(loadMuteState());

    // Load Class Name
    const storedClassName = loadClassName();
    if (storedClassName) {
      setClassName(storedClassName);
    }

    // Load Students
    const existingData = loadStudents();
    if (existingData && existingData.length > 0) {
      setStudents(existingData);
    } else {
      if (storedClassName) {
        setStudents(generateInitialStudents());
      }
    }
    setIsLoaded(true);
  }, []);

  // Persist Data on Change
  useEffect(() => {
    if (isLoaded && className) {
      saveStudents(students);
    }
  }, [students, isLoaded, className]);

  // --- Audio Helpers ---

  const playSound = useCallback((audio: HTMLAudioElement | null) => {
    if (isMuted || !audio) return;
    
    // Check if audio is ready/valid
    if (audio.error) {
       console.warn("Audio resource failed to load.");
       return;
    }

    // Reset for rapid clicking
    audio.currentTime = 0; 
    
    // Play with error catch for autoplay policies
    audio.play().catch(e => {
       // Silent catch for interaction-needed errors
       console.log("Audio playback skipped:", e.message);
    });
  }, [isMuted]);

  // --- Handlers ---

  const handleStartClass = (name: string) => {
    setClassName(name);
    saveClassName(name);
    if (students.length === 0) {
      const initial = generateInitialStudents();
      setStudents(initial);
      saveStudents(initial);
    }
  };

  const handleToggleMute = () => {
    const newState = !isMuted;
    setIsMuted(newState);
    saveMuteState(newState);
  };

  const handleStudentClick = useCallback((id: string) => {
    if (isEditMode) return;

    // Play grow sound immediately
    playSound(growAudioRef.current);

    setStudents((prevStudents) => {
      return prevStudents.map((student) => {
        if (student.id !== id) return student;

        const nextLevel = student.level + 1;

        // Check if round is completed
        if (nextLevel >= MAX_LEVEL) {
          triggerCelebration();
          
          // Play Level Up sound with slight delay
          setTimeout(() => {
            playSound(levelUpAudioRef.current);
          }, 200);
          
          return {
            ...student,
            level: 0,
            badges: student.badges + 1,
          };
        }

        // Just increment level
        return {
          ...student,
          level: nextLevel,
        };
      });
    });
  }, [isEditMode, playSound]);

  const handleRenameStudent = useCallback((id: string, newName: string) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, name: newName } : s));
  }, []);

  const handleDeleteStudent = useCallback((id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
  }, []);

  const handleAddStudent = useCallback((name: string) => {
    const newStudent: Student = {
      id: `student-${Date.now()}`,
      name: name,
      level: 0,
      badges: 0
    };
    setStudents(prev => [...prev, newStudent]);
  }, []);

  const triggerCelebration = () => {
    const duration = 1500;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: currentTheme === 'garden' ? ['#22c55e', '#eab308'] : ['#3b82f6', '#06b6d4']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: currentTheme === 'garden' ? ['#22c55e', '#eab308'] : ['#3b82f6', '#06b6d4']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  const toggleTheme = () => {
    setCurrentTheme((prev) => (prev === 'garden' ? 'cyber' : 'garden'));
  };

  if (!isLoaded) return null;

  if (!className) {
    return <WelcomeScreen onStart={handleStartClass} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col transition-colors duration-500">
      <Header 
        currentTheme={currentTheme}
        className={className} 
        onToggleTheme={toggleTheme} 
        themeConfig={THEMES[currentTheme]}
        isEditMode={isEditMode}
        onToggleEditMode={() => setIsEditMode(!isEditMode)}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
      />

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Intro / Stats */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between space-y-4 sm:space-y-0 text-center sm:text-left">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              {isEditMode ? 'Manage Class' : THEMES[currentTheme].name}
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              {isEditMode 
                ? 'Add, rename, or remove students.' 
                : 'Tap on a student card to track their daily growth.'}
            </p>
          </div>
          {!isEditMode && (
             <div className="text-sm font-medium text-gray-400 bg-white px-3 py-1 rounded-full border border-gray-100 shadow-sm inline-block">
                Total Students: {students.length}
             </div>
          )}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pb-12">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              theme={THEMES[currentTheme]}
              isEditMode={isEditMode}
              onProgress={handleStudentClick}
              onRename={handleRenameStudent}
              onDelete={handleDeleteStudent}
            />
          ))}
          
          {/* Add Student Card (Only in Edit Mode) */}
          {isEditMode && (
            <AddStudentCard onAdd={handleAddStudent} />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-gray-400 text-xs">
          © {new Date().getFullYear()} ClassGarden. Designed for growth.
        </div>
      </footer>
    </div>
  );
};

export default App;