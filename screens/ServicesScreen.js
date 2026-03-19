import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';

const ServicesScreen = ({ navigation }) => {
  const [location, setLocation] = useState(null);
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [nearbyStores, setNearbyStores] = useState([]);
  const [serviceRequests, setServiceRequests] = useState([]);

  // Detect location
  const detectLocation = async () => {
    setLoading(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Allow location to see nearby services');
        setLoading(false);
        return;
      }

      const loc = await Location.getCurrentPositionAsync({});
      const addressData = await Location.reverseGeocodeAsync({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude
      });

      setLocation(loc.coords);
      
      // Format address
      const addressParts = [
        addressData[0].street,
        addressData[0].city,
        addressData[0].region,
        addressData[0].country
      ].filter(part => part);
      
      setAddress(addressParts.join(', '));

      // Simulate nearby stores based on location
      setNearbyStores([
        { 
          id: 1, 
          name: 'Mobile Shop Store - Main', 
          distance: '0.5 km', 
          time: '10 min',
          address: '123 Main Street',
          phone: '+1 234 567 890'
        },
        { 
          id: 2, 
          name: 'Tech Service Center', 
          distance: '1.2 km', 
          time: '15 min',
          address: '456 Tech Avenue',
          phone: '+1 234 567 891'
        },
        { 
          id: 3, 
          name: 'Phone Repair Shop', 
          distance: '2.0 km', 
          time: '25 min',
          address: '789 Repair Road',
          phone: '+1 234 567 892'
        },
      ]);

    } catch (error) {
      Alert.alert('Error', 'Could not get location');
    } finally {
      setLoading(false);
    }
  };

  // Load service requests
  useEffect(() => {
    setServiceRequests([
      {
        id: 1,
        type: 'Repair',
        status: 'pending',
        date: '2024-03-20',
        description: 'Screen replacement - iPhone 15 Pro',
        price: '$199'
      },
      {
        id: 2,
        type: 'Maintenance',
        status: 'completed',
        date: '2024-03-15',
        description: 'Battery check - Samsung S24',
        price: '$49'
      },
      {
        id: 3,
        type: 'Consultation',
        status: 'scheduled',
        date: '2024-03-25',
        description: 'Phone selection advice',
        price: 'Free'
      }
    ]);
  }, []);

  const requestService = (type) => {
    Alert.alert(
      'Request Service',
      `Would you like to request ${type} service?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Request', 
          onPress: () => {
            Alert.alert(
              'Success', 
              'Service request sent! We will contact you soon.',
              [
                { text: 'OK', onPress: () => {
                  // Add new service request to list
                  const newRequest = {
                    id: serviceRequests.length + 1,
                    type,
                    status: 'pending',
                    date: new Date().toISOString().split('T')[0],
                    description: `${type} service requested`,
                    price: 'TBD'
                  };
                  setServiceRequests([newRequest, ...serviceRequests]);
                }}
              ]
            );
          }
        }
      ]
    );
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return '#4CAF50';
      case 'pending': return '#FF9800';
      case 'scheduled': return '#007AFF';
      default: return '#999';
    }
  };

  const callStore = (phone) => {
    Alert.alert('Call', `Calling ${phone}...`);
  };

  const navigateToStore = (store) => {
    Alert.alert(
      'Navigate',
      `Get directions to ${store.name}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open Maps', onPress: () => Alert.alert('Opening Maps...') }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient
          colors={['#007AFF', '#00C6FF']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <Text style={styles.headerTitle}>Services</Text>
          <Text style={styles.headerSubtitle}>We're here to help you</Text>
        </LinearGradient>

        {/* Location Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="location-outline" size={24} color="#007AFF" />
            <Text style={styles.sectionTitle}>Your Location</Text>
          </View>
          
          {address ? (
            <View style={styles.locationCard}>
              <Icon name="navigate" size={20} color="#4CAF50" />
              <Text style={styles.addressText}>{address}</Text>
              <TouchableOpacity onPress={detectLocation} style={styles.refreshButton}>
                <Icon name="refresh" size={18} color="#007AFF" />
              </TouchableOpacity>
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
        </View>

        {/* Nearby Stores */}
        {nearbyStores.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Icon name="storefront-outline" size={24} color="#007AFF" />
              <Text style={styles.sectionTitle}>Nearby Stores</Text>
            </View>
            {nearbyStores.map(store => (
              <View key={store.id} style={styles.storeCard}>
                <View style={styles.storeInfo}>
                  <Text style={styles.storeName}>{store.name}</Text>
                  <View style={styles.storeDetails}>
                    <Icon name="location" size={14} color="#666" />
                    <Text style={styles.storeDistance}>{store.distance}</Text>
                    <Icon name="time" size={14} color="#666" style={styles.timeIcon} />
                    <Text style={styles.storeTime}>{store.time}</Text>
                  </View>
                  <Text style={styles.storeAddress} numberOfLines={1}>
                    {store.address}
                  </Text>
                </View>
                <View style={styles.storeActions}>
                  <TouchableOpacity 
                    style={styles.storeAction}
                    onPress={() => callStore(store.phone)}
                  >
                    <Icon name="call" size={18} color="#4CAF50" />
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={styles.storeAction}
                    onPress={() => navigateToStore(store)}
                  >
                    <Icon name="navigate" size={18} color="#007AFF" />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Service Requests */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="construct-outline" size={24} color="#007AFF" />
            <Text style={styles.sectionTitle}>Service Requests</Text>
          </View>
          {serviceRequests.map(request => (
            <View key={request.id} style={styles.requestCard}>
              <View style={styles.requestHeader}>
                <Text style={styles.requestType}>{request.type}</Text>
                <View style={[
                  styles.statusBadge,
                  { backgroundColor: getStatusColor(request.status) }
                ]}>
                  <Text style={styles.statusText}>{request.status}</Text>
                </View>
              </View>
              <Text style={styles.requestDescription}>{request.description}</Text>
              <View style={styles.requestFooter}>
                <Text style={styles.requestDate}>📅 {request.date}</Text>
                <Text style={styles.requestPrice}>💰 {request.price}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Available Services */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="apps-outline" size={24} color="#007AFF" />
            <Text style={styles.sectionTitle}>Available Services</Text>
          </View>
          
          <View style={styles.servicesGrid}>
            <TouchableOpacity 
              style={styles.serviceItem}
              onPress={() => requestService('Repair')}
            >
              <View style={styles.serviceIcon}>
                <Icon name="phone-portrait" size={30} color="#007AFF" />
              </View>
              <Text style={styles.serviceName}>Phone Repair</Text>
              <Text style={styles.serviceDesc}>Screen, battery, etc.</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.serviceItem}
              onPress={() => requestService('Maintenance')}
            >
              <View style={styles.serviceIcon}>
                <Icon name="build" size={30} color="#007AFF" />
              </View>
              <Text style={styles.serviceName}>Maintenance</Text>
              <Text style={styles.serviceDesc}>Checkup & cleaning</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.serviceItem}
              onPress={() => requestService('Consultation')}
            >
              <View style={styles.serviceIcon}>
                <Icon name="chatbubbles" size={30} color="#007AFF" />
              </View>
              <Text style={styles.serviceName}>Consultation</Text>
              <Text style={styles.serviceDesc}>Expert advice</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.serviceItem}
              onPress={() => requestService('Trade-in')}
            >
              <View style={styles.serviceIcon}>
                <Icon name="swap-horizontal" size={30} color="#007AFF" />
              </View>
              <Text style={styles.serviceName}>Trade-in</Text>
              <Text style={styles.serviceDesc}>Get offer for old phone</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.serviceItem}
              onPress={() => requestService('Unlocking')}
            >
              <View style={styles.serviceIcon}>
                <Icon name="key" size={30} color="#007AFF" />
              </View>
              <Text style={styles.serviceName}>Unlocking</Text>
              <Text style={styles.serviceDesc}>Network unlock</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.serviceItem}
              onPress={() => requestService('Data Recovery')}
            >
              <View style={styles.serviceIcon}>
                <Icon name="cloud-upload" size={30} color="#007AFF" />
              </View>
              <Text style={styles.serviceName}>Data Recovery</Text>
              <Text style={styles.serviceDesc}>Recover lost data</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Support Section */}
        <View style={styles.supportSection}>
          <Text style={styles.supportTitle}>Need immediate help?</Text>
          <View style={styles.supportButtons}>
            <TouchableOpacity 
              style={styles.supportButton}
              onPress={() => Alert.alert('Calling', 'Calling customer support...')}
            >
              <Icon name="call" size={20} color="#fff" />
              <Text style={styles.supportButtonText}>Call Us</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.supportButton, styles.chatButton]}
              onPress={() => Alert.alert('Chat', 'Opening chat support...')}
            >
              <Icon name="chatbubble" size={20} color="#007AFF" />
              <Text style={[styles.supportButtonText, styles.chatButtonText]}>Chat</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.supportHours}>Available 24/7</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 30,
    paddingTop: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
    marginTop: 5,
  },
  section: {
    backgroundColor: '#fff',
    margin: 16,
    marginBottom: 8,
    padding: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginLeft: 10,
  },
  detectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    backgroundColor: '#f0f8ff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#007AFF',
    borderStyle: 'dashed',
  },
  detectText: {
    marginLeft: 10,
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '500',
  },
  locationCard: {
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
  refreshButton: {
    padding: 6,
  },
  storeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  storeInfo: {
    flex: 1,
  },
  storeName: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  storeDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  storeDistance: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
    marginRight: 12,
  },
  timeIcon: {
    marginLeft: 8,
  },
  storeTime: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  storeAddress: {
    fontSize: 12,
    color: '#999',
  },
  storeActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  storeAction: {
    padding: 8,
    marginLeft: 4,
  },
  requestCard: {
    padding: 12,
    backgroundColor: '#f8f9ff',
    borderRadius: 8,
    marginBottom: 8,
  },
  requestHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  requestType: {
    fontSize: 16,
    fontWeight: '600',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    textTransform: 'capitalize',
  },
  requestDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  requestFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  requestDate: {
    fontSize: 12,
    color: '#999',
  },
  requestPrice: {
    fontSize: 12,
    color: '#007AFF',
    fontWeight: '500',
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  serviceItem: {
    width: '48%',
    padding: 16,
    backgroundColor: '#f8f9ff',
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  serviceIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  serviceName: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  serviceDesc: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  supportSection: {
    backgroundColor: '#fff',
    margin: 16,
    marginTop: 8,
    marginBottom: 30,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  supportTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
  },
  supportButtons: {
    flexDirection: 'row',
    width: '100%',
  },
  supportButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    marginHorizontal: 5,
  },
  chatButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  supportButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  chatButtonText: {
    color: '#007AFF',
  },
  supportHours: {
    marginTop: 12,
    fontSize: 12,
    color: '#666',
  },
});

export default ServicesScreen;