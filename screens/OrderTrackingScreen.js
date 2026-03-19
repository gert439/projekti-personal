import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const OrderTrackingScreen = ({ route }) => {
  const { order } = route.params;

  const steps = [
    { status: 'pending', label: 'Order Placed', date: order.date, icon: 'checkmark-circle' },
    { status: 'confirmed', label: 'Order Confirmed', date: order.date, icon: 'checkmark-circle' },
    { status: 'shipped', label: 'Shipped', date: null, icon: 'cube' },
    { status: 'out-for-delivery', label: 'Out for Delivery', date: null, icon: 'bicycle' },
    { status: 'delivered', label: 'Delivered', date: null, icon: 'home' }
  ];

  const getStepStatus = (stepStatus) => {
    if (stepStatus === 'delivered') return 'completed';
    if (order.status === 'shipped' && stepStatus === 'shipped') return 'active';
    if (order.status === 'confirmed' && stepStatus === 'confirmed') return 'active';
    if (order.status === 'pending' && stepStatus === 'pending') return 'active';
    if (order.status === 'shipped' && ['pending', 'confirmed'].includes(stepStatus)) return 'completed';
    return 'pending';
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.orderNumber}>Order #{order.orderNumber}</Text>
          <Text style={styles.estimatedDelivery}>
            Estimated Delivery: {order.estimatedDelivery}
          </Text>
        </View>

        <View style={styles.timeline}>
          {steps.map((step, index) => {
            const status = getStepStatus(step.status);
            return (
              <View key={step.label} style={styles.stepContainer}>
                <View style={styles.stepLeft}>
                  <View style={[
                    styles.stepIcon,
                    status === 'completed' && styles.completedIcon,
                    status === 'active' && styles.activeIcon
                  ]}>
                    <Icon 
                      name={status === 'completed' ? 'checkmark' : step.icon} 
                      size={20} 
                      color={status === 'pending' ? '#999' : '#fff'} 
                    />
                  </View>
                  {index < steps.length - 1 && (
                    <View style={[
                      styles.stepLine,
                      status === 'completed' && styles.completedLine
                    ]} />
                  )}
                </View>
                <View style={styles.stepRight}>
                  <Text style={[
                    styles.stepLabel,
                    status === 'active' && styles.activeLabel
                  ]}>
                    {step.label}
                  </Text>
                  {step.date && (
                    <Text style={styles.stepDate}>
                      {new Date(step.date).toLocaleDateString()}
                    </Text>
                  )}
                </View>
              </View>
            );
          })}
        </View>

        <View style={styles.deliveryAddress}>
          <Text style={styles.addressTitle}>Delivery Address</Text>
          <Text style={styles.addressText}>{order.shippingAddress.fullName}</Text>
          <Text style={styles.addressText}>{order.shippingAddress.address}</Text>
          <Text style={styles.addressText}>
            {order.shippingAddress.city}, {order.shippingAddress.zipCode}
          </Text>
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
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 16,
  },
  orderNumber: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  estimatedDelivery: {
    fontSize: 14,
    color: '#007AFF',
  },
  timeline: {
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 16,
  },
  stepContainer: {
    flexDirection: 'row',
    minHeight: 60,
  },
  stepLeft: {
    width: 40,
    alignItems: 'center',
  },
  stepIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  completedIcon: {
    backgroundColor: '#4CAF50',
  },
  activeIcon: {
    backgroundColor: '#007AFF',
  },
  stepLine: {
    width: 2,
    flex: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 4,
  },
  completedLine: {
    backgroundColor: '#4CAF50',
  },
  stepRight: {
    flex: 1,
    paddingLeft: 12,
    paddingBottom: 20,
  },
  stepLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#666',
  },
  activeLabel: {
    color: '#007AFF',
    fontWeight: '600',
  },
  stepDate: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  deliveryAddress: {
    backgroundColor: '#fff',
    padding: 20,
  },
  addressTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  addressText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
});

export default OrderTrackingScreen;