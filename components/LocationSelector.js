import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { getCurrentLocation } from '../services/LocationServices';

const LocationSelector = ({ onLocationSelected }) => {
  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState(null);
  const [address, setAddress] = useState('');

  const detectLocation = async () => {
    setLoading(true);
    try {
      const result = await getCurrentLocation();
      
      if (result) {
        setLocation(result.coords);
        
        // Format address
        const addressParts = [
          result.address.street,
          result.address.city,
          result.address.region,
          result.address.country
        ].filter(part => part);
        
        const addressStr = addressParts.join(', ');
        setAddress(addressStr);
        
        if (onLocationSelected) {
          onLocationSelected(result);
        }
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to get location');
    } finally {
      setLoading(false);
    }
  };

  const clearLocation = () => {
    setLocation(null);
    setAddress('');
    if (onLocationSelected) {
      onLocationSelected(null);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Delivery Location</Text>
      
      {address ? (
        <View style={styles.addressContainer}>
          <Icon name="location" size={20} color="#4CAF50" />
          <Text style={styles.addressText} numberOfLines={2}>
            {address}
          </Text>
          <View style={styles.addressActions}>
            <TouchableOpacity onPress={detectLocation} style={styles.actionButton}>
              <Icon name="refresh" size={18} color="#007AFF" />
            </TouchableOpacity>
            <TouchableOpacity onPress={clearLocation} style={styles.actionButton}>
              <Icon name="close" size={18} color="#ff4444" />
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <TouchableOpacity 
          style={styles.detectButton}
          onPress={detectLocation}
          disabled={loading}
        >
          {loading ? (
            <>
              <ActivityIndicator size="small" color="#007AFF" />
              <Text style={styles.detectText}>Getting location...</Text>
            </>
          ) : (
            <>
              <Icon name="locate" size={20} color="#007AFF" />
              <Text style={styles.detectText}>Detect My Location</Text>
            </>
          )}
        </TouchableOpacity>
      )}
      
      {location && (
        <View style={styles.coordinatesContainer}>
          <Icon name="information-circle-outline" size={14} color="#999" />
          <Text style={styles.coordinatesText}>
            Accuracy: ±{Math.round(location.accuracy)}m
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    padding: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  detectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    backgroundColor: '#f0f8ff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#007AFF',
    borderStyle: 'dashed',
  },
  detectText: {
    marginLeft: 10,
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '500',
  },
  addressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  addressText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: '#333',
  },
  addressActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    padding: 6,
    marginLeft: 4,
  },
  coordinatesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    paddingHorizontal: 4,
  },
  coordinatesText: {
    fontSize: 12,
    color: '#999',
    marginLeft: 4,
  },
});

export default LocationSelector;