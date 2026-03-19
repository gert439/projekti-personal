import React from 'react';
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  Dimensions
} from 'react-native';

const { width } = Dimensions.get('window');

// Background image (vendos një foto të bukur)
const backgroundImage = { uri: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80' };

const HeroSection = ({ title, subtitle }) => {
  return (
    <ImageBackground
      source={backgroundImage}
      style={styles.hero}
      imageStyle={styles.heroImage}
    >
      <View style={styles.overlay}>
        <Text style={styles.heroTitle}>{title || 'Mobile Shop'}</Text>
        <Text style={styles.heroSubtitle}>
          {subtitle || 'Discover the latest smartphones at best prices'}
        </Text>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  hero: {
    width: width,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroImage: {
    resizeMode: 'cover',
  },
  overlay: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
  },
});

export default HeroSection;