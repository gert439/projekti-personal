import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

// Coupons të disponueshme
const availableCoupons = [
  {
    id: 1,
    code: 'WELCOME10',
    discount: 10,
    type: 'percentage',
    minPurchase: 50,
    description: '10% off on your first purchase'
  },
  {
    id: 2,
    code: 'SAVE20',
    discount: 20,
    type: 'percentage',
    minPurchase: 100,
    description: '20% off on orders above $100'
  },
  {
    id: 3,
    code: 'FLAT50',
    discount: 50,
    type: 'fixed',
    minPurchase: 200,
    description: '$50 off on orders above $200'
  },
  {
    id: 4,
    code: 'FREESHIP',
    discount: 0,
    type: 'freeshipping',
    minPurchase: 0,
    description: 'Free shipping on all orders'
  }
];

const CouponInput = ({ onApplyCoupon }) => {
  const [code, setCode] = useState('');
  const [applied, setApplied] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  const applyCoupon = () => {
    const coupon = availableCoupons.find(c => c.code === code.toUpperCase());
    
    if (coupon) {
      setApplied(true);
      setAppliedCoupon(coupon);
      if (onApplyCoupon) {
        onApplyCoupon(coupon);
      }
      Alert.alert('Success', `Coupon ${code} applied successfully!`);
    } else {
      Alert.alert('Invalid', 'Coupon code not found');
    }
  };

  const removeCoupon = () => {
    setApplied(false);
    setCode('');
    setAppliedCoupon(null);
    if (onApplyCoupon) {
      onApplyCoupon(null);
    }
    Alert.alert('Removed', 'Coupon removed');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Have a coupon?</Text>
      
      {!applied ? (
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Enter coupon code"
            value={code}
            onChangeText={setCode}
            autoCapitalize="characters"
            maxLength={20}
          />
          <TouchableOpacity 
            style={[styles.applyButton, !code && styles.applyButtonDisabled]}
            onPress={applyCoupon}
            disabled={!code}
          >
            <Text style={styles.applyText}>Apply</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.appliedContainer}>
          <Icon name="checkmark-circle" size={20} color="#4CAF50" />
          <View style={styles.appliedInfo}>
            <Text style={styles.appliedCode}>{appliedCoupon?.code}</Text>
            <Text style={styles.appliedDescription}>{appliedCoupon?.description}</Text>
          </View>
          <TouchableOpacity onPress={removeCoupon} style={styles.removeButton}>
            <Icon name="close" size={18} color="#ff4444" />
          </TouchableOpacity>
        </View>
      )}

      {/* Lista e kuponeve të disponueshme */}
      {!applied && (
        <View style={styles.availableCoupons}>
          <Text style={styles.availableTitle}>Available coupons:</Text>
          <View style={styles.couponTags}>
            {availableCoupons.map(coupon => (
              <TouchableOpacity
                key={coupon.id}
                style={styles.couponTag}
                onPress={() => setCode(coupon.code)}
              >
                <Text style={styles.couponTagText}>{coupon.code}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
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
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
    marginRight: 10,
    fontSize: 14,
  },
  applyButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  applyButtonDisabled: {
    backgroundColor: '#ccc',
  },
  applyText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  appliedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    padding: 12,
    borderRadius: 8,
  },
  appliedInfo: {
    flex: 1,
    marginLeft: 10,
  },
  appliedCode: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  appliedDescription: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  removeButton: {
    padding: 6,
  },
  availableCoupons: {
    marginTop: 12,
  },
  availableTitle: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  couponTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  couponTag: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 4,
  },
  couponTagText: {
    fontSize: 12,
    color: '#007AFF',
    fontWeight: '500',
  },
});

export default CouponInput;