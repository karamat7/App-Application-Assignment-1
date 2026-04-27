import React, { useState } from 'react';
import { View, TextInput, Button } from 'react-native';

export default function AddExerciseScreen({ route, navigation }) {
  const { setExercises } = route.params;
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  const addExercise = () => {
    setExercises((prev) => [
      ...prev,
      { id: Date.now().toString(), name, description, image },
    ]);
    navigation.goBack();
  };

  return (
    <View>
      <TextInput placeholder="Exercise Name" value={name} onChangeText={setName} />
      <TextInput placeholder="Description" value={description} onChangeText={setDescription} />
      <TextInput placeholder="Image URL" value={image} onChangeText={setImage} />
      <Button title="Save" onPress={addExercise} />
    </View>
  );
}
