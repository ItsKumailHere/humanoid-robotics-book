/**
 * Exercise Model
 * Represents an exercise in the textbook with validation and utility functions
 */

import { validateExercise } from '../utils/validation';

class Exercise {
  constructor({
    id,
    type = 'multiple-choice',
    question = '',
    options = [],
    correctAnswers = [],
    description = '',
    solution = '',
    difficulty = 'beginner',
    relatedConcepts = [],
    hints = [],
    explanation = '',
    tags = [],
    metadata = {}
  }) {
    this.id = id;
    this.type = type;
    this.question = question;
    this.options = options;
    this.correctAnswers = Array.isArray(correctAnswers) ? correctAnswers : [correctAnswers];
    this.description = description;
    this.solution = solution;
    this.difficulty = difficulty;
    this.relatedConcepts = relatedConcepts;
    this.hints = hints;
    this.explanation = explanation;
    this.tags = tags;
    this.metadata = metadata;
    this.createdAt = metadata.createdAt || new Date().toISOString();
    this.updatedAt = metadata.updatedAt || new Date().toISOString();
  }

  /**
   * Validates the exercise data
   * @returns {object} Object with isValid boolean and errors array
   */
  validate() {
    return validateExercise(this);
  }

  /**
   * Checks if an answer is correct
   * @param {any} userAnswer - The answer provided by the user
   * @returns {boolean} Whether the answer is correct
   */
  checkAnswer(userAnswer) {
    if (this.type === 'multiple-select') {
      // For multiple selection, check if arrays match exactly
      if (Array.isArray(userAnswer) && Array.isArray(this.correctAnswers)) {
        return userAnswer.length === this.correctAnswers.length && 
               userAnswer.every(answer => this.correctAnswers.includes(answer));
      }
      return false;
    } else {
      // For single selection, check if answer matches
      return this.correctAnswers.includes(userAnswer);
    }
  }

  /**
   * Gets a hint for the exercise
   * @param {number} hintIndex - Index of the hint to retrieve
   * @returns {string} The hint text or empty string
   */
  getHint(hintIndex = 0) {
    if (Array.isArray(this.hints) && this.hints.length > 0) {
      return this.hints[hintIndex] || this.hints[0];
    }
    return '';
  }

  /**
   * Converts the exercise to a plain object
   * @returns {object} Plain object representation of the exercise
   */
  toObject() {
    return {
      id: this.id,
      type: this.type,
      question: this.question,
      options: this.options,
      correctAnswers: this.correctAnswers,
      description: this.description,
      solution: this.solution,
      difficulty: this.difficulty,
      relatedConcepts: this.relatedConcepts,
      hints: this.hints,
      explanation: this.explanation,
      tags: this.tags,
      metadata: this.metadata,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }

  /**
   * Creates an Exercise instance from a plain object
   * @param {object} plainObject - Plain object representation of an exercise
   * @returns {Exercise} New Exercise instance
   */
  static fromObject(plainObject) {
    return new Exercise(plainObject);
  }

  /**
   * Creates a MCQ (Multiple Choice Question) exercise
   * @param {string} id - Unique identifier for the exercise
   * @param {string} question - The question text
   * @param {Array} options - Array of options, each with value and text
   * @param {any} correctAnswer - The correct answer value
   * @param {object} options - Additional options for the exercise
   * @returns {Exercise} New Exercise instance
   */
  static createMCQ(id, question, options, correctAnswer, { 
    description = '', 
    solution = '', 
    difficulty = 'beginner',
    relatedConcepts = [],
    hints = [],
    explanation = '',
    tags = []
  } = {}) {
    return new Exercise({
      id,
      type: 'multiple-choice',
      question,
      options,
      correctAnswers: [correctAnswer], // Correct answer in array form
      description,
      solution,
      difficulty,
      relatedConcepts,
      hints,
      explanation,
      tags
    });
  }

  /**
   * Creates a Multiple Select exercise
   * @param {string} id - Unique identifier for the exercise
   * @param {string} question - The question text
   * @param {Array} options - Array of options, each with value and text
   * @param {Array} correctAnswers - Array of correct answer values
   * @param {object} options - Additional options for the exercise
   * @returns {Exercise} New Exercise instance
   */
  static createMultipleSelect(id, question, options, correctAnswers, { 
    description = '', 
    solution = '', 
    difficulty = 'intermediate',
    relatedConcepts = [],
    hints = [],
    explanation = '',
    tags = []
  } = {}) {
    return new Exercise({
      id,
      type: 'multiple-select',
      question,
      options,
      correctAnswers,
      description,
      solution,
      difficulty,
      relatedConcepts,
      hints,
      explanation,
      tags
    });
  }
}

export default Exercise;