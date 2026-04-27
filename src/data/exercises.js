// Use exact filenames that exist in /assets


export const gymCategories = [
  {
    title: 'Strength Training',
    data: [
      { id: '7', name: 'Bench Press', description: '3 sets of 10 reps',image: require('../../assets/Bench_Press.webp') },
      { id: '8', name: 'Deadlift', description: '3 sets of 8 reps',image: require('../../assets/Deadlift.webp') },
    ],
  },
  {
    title: 'Cardio',
    data: [
      { id: '9', name: 'Running', description: '20 minutes jog',image: require('../../assets/Running.webp') },
      { id: '10', name: 'Cycling', description: '15 minutes ride',image: require('../../assets/Cycling.webp') },
    ],
  },
  {
    title: 'Yoga & Flexibility',
    data: [
      { id: '11', name: 'Yoga', description: '5 Minutes',image: require('../../assets/yoga.webp') },
      { id: '12', name: 'Stretching', description: '10 minutes',image: require('../../assets/Stretching.webp') },
    ],
  },
];
