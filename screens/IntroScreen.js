import React, { useEffect, useRef } from 'react';
import { View, Image, StyleSheet, Text, Animated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const IntroScreen = ({ navigation }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    // Start Animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();

    // Navigation Timer
    const timer = setTimeout(() => {
      navigation.replace('Home');
    }, 10000); 

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <LinearGradient
      colors={['#0f2027', '#203a43', '#2c5364']}
      style={styles.container}
    >
      <Animated.View style={[
        styles.contentContainer,
        {
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }]
        }
      ]}>
        
        <View style={styles.imageWrapper}>
           {/* Glow Effect */}
           <View style={styles.glow} />
           <Image
            source={require('../assets/images/anhdaidien.jpg')} 
            style={styles.logo}
            resizeMode="cover"
          />
        </View>

        <Text style={styles.title}>MY PORTFOLIO</Text>
        <Text style={styles.subtitle}>Welcome to my creative space</Text>

        <View style={styles.loadingBarContainer}>
           <View style={styles.loadingBar} />
        </View>
        <Text style={styles.loadingText}>Loading assets...</Text>

      </Animated.View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentContainer: {
    alignItems: 'center',
    width: '100%',
  },
  imageWrapper: {
    position: 'relative',
    marginBottom: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  glow: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(0, 255, 157, 0.2)',
    shadowColor: "#00ff9d",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 30,
    elevation: 20,
  },
  logo: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 3,
    borderColor: '#00ff9d',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 2,
    marginBottom: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#a8b2d1',
    fontWeight: '300',
    letterSpacing: 1,
    marginBottom: 50,
  },
  loadingBarContainer: {
    width: width * 0.6,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 10,
  },
  loadingBar: {
    width: '100%', // In a real app, this would be animated
    height: '100%',
    backgroundColor: '#00ff9d',
  },
  loadingText: {
    color: '#64ffda',
    fontSize: 12,
    fontFamily: 'monospace',
  }
});

export default IntroScreen;
