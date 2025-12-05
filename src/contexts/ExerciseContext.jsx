import React, { createContext, useContext, useReducer } from 'react';

// Initial state for exercise management
const initialState = {
  userExercises: {}, // Track user's exercise attempts: { exerciseId: { answer, isCorrect, timestamp } }
  userProgress: {}, // Track user progress: { chapterId: { completedExercises: [], completionPercentage } }
  currentExerciseId: null,
  exerciseStatus: {}, // Track status of exercises: { exerciseId: 'pending' | 'in-progress' | 'completed' }
};

// Action types
const actionTypes = {
  SUBMIT_EXERCISE: 'SUBMIT_EXERCISE',
  UPDATE_PROGRESS: 'UPDATE_PROGRESS',
  SET_CURRENT_EXERCISE: 'SET_CURRENT_EXERCISE',
  RESET_EXERCISE: 'RESET_EXERCISE',
  LOAD_USER_DATA: 'LOAD_USER_DATA',
};

// Reducer function
const exerciseReducer = (state, action) => {
  switch (action.type) {
    case actionTypes.SUBMIT_EXERCISE:
      const { exerciseId, answer, isCorrect } = action.payload;
      const newExerciseData = {
        answer,
        isCorrect,
        timestamp: new Date().toISOString(),
      };

      // Update user exercises
      const updatedUserExercises = {
        ...state.userExercises,
        [exerciseId]: newExerciseData,
      };

      // Update exercise status
      const updatedStatus = {
        ...state.exerciseStatus,
        [exerciseId]: isCorrect ? 'completed' : 'in-progress',
      };

      return {
        ...state,
        userExercises: updatedUserExercises,
        exerciseStatus: updatedStatus,
      };

    case actionTypes.UPDATE_PROGRESS:
      const { chapterId, exerciseId } = action.payload;
      const chapterProgress = state.userProgress[chapterId] || { completedExercises: [], completionPercentage: 0 };
      
      const updatedCompleted = [...chapterProgress.completedExercises];
      if (!updatedCompleted.includes(exerciseId)) {
        updatedCompleted.push(exerciseId);
      }
      
      const newCompletionPercentage = Math.round(
        (updatedCompleted.length / action.payload.totalExercises) * 100
      );

      return {
        ...state,
        userProgress: {
          ...state.userProgress,
          [chapterId]: {
            completedExercises: updatedCompleted,
            completionPercentage: newCompletionPercentage,
          },
        },
      };

    case actionTypes.SET_CURRENT_EXERCISE:
      return {
        ...state,
        currentExerciseId: action.payload.exerciseId,
      };

    case actionTypes.RESET_EXERCISE:
      const exerciseIdToReset = action.payload.exerciseId;
      const newUserExercises = { ...state.userExercises };
      delete newUserExercises[exerciseIdToReset];
      
      return {
        ...state,
        userExercises: newUserExercises,
        exerciseStatus: {
          ...state.exerciseStatus,
          [exerciseIdToReset]: 'pending',
        },
      };

    case actionTypes.LOAD_USER_DATA:
      return {
        ...state,
        ...action.payload,
      };

    default:
      return state;
  }
};

// Create context
const ExerciseContext = createContext();

// Provider component
export const ExerciseProvider = ({ children }) => {
  const [state, dispatch] = useReducer(exerciseReducer, initialState);

  // Actions
  const submitExercise = (exerciseId, answer, isCorrect, chapterId = null) => {
    dispatch({
      type: actionTypes.SUBMIT_EXERCISE,
      payload: { exerciseId, answer, isCorrect },
    });

    // Update progress if chapterId is provided
    if (chapterId) {
      // Get total exercises for the chapter from the state
      // In a real implementation, this would come from chapter metadata
      const totalExercises = 5; // Placeholder - would be determined by chapter
      updateProgress(chapterId, exerciseId, totalExercises);
    }
  };

  const updateProgress = (chapterId, exerciseId, totalExercises) => {
    dispatch({
      type: actionTypes.UPDATE_PROGRESS,
      payload: { chapterId, exerciseId, totalExercises },
    });
  };

  const setCurrentExercise = (exerciseId) => {
    dispatch({
      type: actionTypes.SET_CURRENT_EXERCISE,
      payload: { exerciseId },
    });
  };

  const resetExercise = (exerciseId) => {
    dispatch({
      type: actionTypes.RESET_EXERCISE,
      payload: { exerciseId },
    });
  };

  const getChapterProgress = (chapterId) => {
    return state.userProgress[chapterId] || { completedExercises: [], completionPercentage: 0 };
  };

  const loadUserData = (userData) => {
    dispatch({
      type: actionTypes.LOAD_USER_DATA,
      payload: userData,
    });
  };

  return (
    <ExerciseContext.Provider
      value={{
        ...state,
        submitExercise,
        updateProgress,
        setCurrentExercise,
        resetExercise,
        getChapterProgress,
        loadUserData,
      }}
    >
      {children}
    </ExerciseContext.Provider>
  );
};

// Custom hook to use the context
export const useExerciseContext = () => {
  const context = useContext(ExerciseContext);
  if (!context) {
    throw new Error('useExerciseContext must be used within an ExerciseProvider');
  }
  return context;
};