import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function QuotesScreen() {
  const [quote, setQuote] = useState('');
  const [author, setAuthor] = useState('');
  const fadeAnim = useRef(new Animated.Value(0)).current; 

  useEffect(() => {
    fetch('https://type.fit/api/quotes')
      .then((res) => res.json())
      .then((data) => {
        const random = data[Math.floor(Math.random() * data.length)];
        setQuote(random.text);
        setAuthor(random.author || 'Unknown');

        // Trigger fade-in animation
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }).start();
      });
  }, []);

  return (
    <LinearGradient
      colors={['#e4e6e7', '#bcc3c50f']} 
      style={styles.container}
    >
      <Animated.View style={[styles.quoteBox, { opacity: fadeAnim }]}>
        <Text style={styles.quoteText}>"{quote}"</Text>
        <Text style={styles.authorText}>— {author}</Text>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quoteBox: {
    backgroundColor: 'rgba(10, 72, 100, 0.85)',
    borderRadius: 12,
    padding: 20,
    width: '90%',
    elevation: 5,
    shadowColor: '#cac1c1',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  quoteText: {
    fontSize: 22,
    fontStyle: 'italic',
    color: '#ede5e5',
    textAlign: 'center',
    marginBottom: 10,
  },
  authorText: {
    fontSize: 16,
    color: '#f5f1f1',
    textAlign: 'right',
  },
});
