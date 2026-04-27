import React, { useState } from 'react';
import { View, FlatList, Button, StyleSheet } from 'react-native';
import ExerciseItem from '../components/ExerciseItem';

export default function HomeScreen({ navigation }) {
  const [exercises, setExercises] = useState([
  { id: '1', name: 'Push Ups', description: '3 sets of 10 reps', image: require('../assets/push_ups.jpg'), video: require('../assets/Push-Up.publer.com.mp4') },
  { id: '2', name: 'Squats', description: '3 sets of 15 reps', image: require('../assets/squat.jpg'), video: require('../assets/Squats.mp4') },
  { id: '3', name: 'Burpees', description: '3 sets of 10 reps', image: require('../assets/burpee.webp'), video: require('../assets/Burpee_Workout.mp4') },
  { id: '4', name: 'Mountain Climbers', description: '3 sets of 30 seconds', image: require('../assets/mountain_climber.webp'), video: require('../assets/Mountain_Climbers.mp4') },
 { id: '5', name: 'Plank', description: 'Hold for 60 seconds', image: require('../assets/plank.jpeg'), video: require('../assets/Planks.mp4') },
  { id: '6', name: 'Lunges', description: 'Do 3 sets of 12 reps each leg', image: require('../assets/lunges.jpeg'), video: require('../assets/Dumbbell_Static_Lunge.mp4') },
  ]);

  return (
    <View style={styles.container}>
      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ExerciseItem
            exercise={item}
            onPress={() => navigation.navigate('Details', { exercise: item })}
          />
        )}
      />
      <Button title="Add Exercise" onPress={() => navigation.navigate('Add Exercise', { setExercises })} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2', paddingTop: 10 },
});
