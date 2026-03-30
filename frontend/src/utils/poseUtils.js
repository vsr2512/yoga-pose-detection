// 5 seconds threshold
const POSE_TIME_THRESHOLD = 5;

export const checkPoseAchievement = async (timeDiff, currentPose, congratsShown, setCongratsShown, accuracy) => {
  if (timeDiff >= POSE_TIME_THRESHOLD && !congratsShown) {
    setCongratsShown(true);
    alert(`Congratulations! You've held the ${currentPose} pose for ${POSE_TIME_THRESHOLD} seconds!`);
    
    // Get the current pose number based on the pose name
    const poseNumber = getPoseNumber(currentPose);
    if (poseNumber) {
      const userEmail = localStorage.getItem('email');
      
      // Save pose record to backend
      try {
        const response = await fetch('http://localhost:5000/api/poses/record', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: userEmail,
            poseNumber,
            poseName: currentPose,
            duration: timeDiff,
            accuracy: accuracy || 0.8, // Default accuracy if not provided
            completed: true
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to save pose record');
        }
      } catch (error) {
        console.error('Error saving pose record:', error);
      }

      // Get existing completed poses from localStorage
      const completedPoses = JSON.parse(localStorage.getItem(`completedPoses_${userEmail}`) || '[]');
      
      // Add the new pose if it's not already completed
      if (!completedPoses.includes(poseNumber)) {
        completedPoses.push(poseNumber);
        localStorage.setItem(`completedPoses_${userEmail}`, JSON.stringify(completedPoses));
      }
    }
  }
};

// Helper function to get pose number from pose name
const getPoseNumber = (poseName) => {
  const poseMap = {
    'Tree': 1,
    'Chair': 2,
    'Cobra': 3,
    'Warrior': 4,
    'Dog': 5,
    'Shoulderstand': 6,
    'Traingle': 7
  };
  return poseMap[poseName];
}; 