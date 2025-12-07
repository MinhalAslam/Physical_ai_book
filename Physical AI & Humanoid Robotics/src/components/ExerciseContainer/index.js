import React from 'react';
import styles from './styles.module.css';

// A reusable component for hands-on exercises in the Physical AI book
const ExerciseContainer = ({ title = "Hands-On Exercise", children, type = "exercise" }) => {
  const getTypeIcon = () => {
    switch(type) {
      case 'challenge':
        return '🏆';
      case 'experiment':
        return '🔬';
      case 'code':
        return '💻';
      case 'thought':
        return '💭';
      default:
        return '📝';
    }
  };

  const getTypeClass = () => {
    switch(type) {
      case 'challenge':
        return styles.challenge;
      case 'experiment':
        return styles.experiment;
      case 'code':
        return styles.code;
      case 'thought':
        return styles.thought;
      default:
        return styles.exercise;
    }
  };

  return (
    <div className={`${styles.exerciseContainer} ${getTypeClass()}`}>
      <div className={styles.exerciseHeader}>
        <span className={styles.icon}>{getTypeIcon()}</span>
        <h3 className={styles.exerciseTitle}>{title}</h3>
      </div>
      <div className={styles.exerciseContent}>
        {children}
      </div>
    </div>
  );
};

export default ExerciseContainer;