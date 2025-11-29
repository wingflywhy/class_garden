import { Student } from '../types';
import { INITIAL_STUDENT_NAMES } from '../constants';

export const generateInitialStudents = (): Student[] => {
  return INITIAL_STUDENT_NAMES.map((name, index) => ({
    id: `student-${index}-${Date.now()}`,
    name,
    level: 0,
    badges: 0,
  }));
};

export const loadStudents = (): Student[] | null => {
  try {
    const stored = localStorage.getItem('classgarden-students');
    return stored ? JSON.parse(stored) : null;
  } catch (e) {
    console.error("Failed to load students", e);
    return null;
  }
};

export const saveStudents = (students: Student[]) => {
  try {
    localStorage.setItem('classgarden-students', JSON.stringify(students));
  } catch (e) {
    console.error("Failed to save students", e);
  }
};

// --- Class Name Persistence ---

export const loadClassName = (): string | null => {
  try {
    return localStorage.getItem('classgarden-classname');
  } catch (e) {
    return null;
  }
};

export const saveClassName = (name: string) => {
  try {
    localStorage.setItem('classgarden-classname', name);
  } catch (e) {
    console.error("Failed to save class name", e);
  }
};

// --- Mute State Persistence ---

export const loadMuteState = (): boolean => {
  try {
    const stored = localStorage.getItem('classgarden-muted');
    return stored === 'true'; // Default is false (sound on) if not found
  } catch (e) {
    return false;
  }
};

export const saveMuteState = (isMuted: boolean) => {
  try {
    localStorage.setItem('classgarden-muted', String(isMuted));
  } catch (e) {
    console.error("Failed to save mute state", e);
  }
};