import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  SafeAreaView,
  ActivityIndicator
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { useUser } from '../context/UserContext';
import LocationSelector from '../components/LocationSelector';
import CouponInput from '../components/CouponInput';

const CheckoutScreen = ({ navigation }) => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { createOrder } = useOrders();
  const { user } = useUser();
  
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [saveInfo, setSaveInfo] = useState(false);
  const [deliveryLocation, setDeliveryLocation] = useState(null);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [deliveryTime, setDeliveryTime] = useState(null);
  
  const [formData, setFormData] = useState({
    // Shipping Information
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: user?.addresses?.[0]?.address || '',
    city: '',
    zipCode: '',
    country: 'United States',
    
    // Payment Information
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: '',
    
    // Billing Information (same as shipping)
    sameAsShipping: true,
    billingAddress: '',
    billingCity: '',
    billingZipCode: '',
    
    // Additional Info
    notes: ''
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    // Clear error for this field
    if (errors[field]) {
      setErrors({ ...errors, [field]: null });
    }
  };

  const handleLocationSelected = (location) => {
    setDeliveryLocation(location);
    if (location?.address) {
      setFormData(prev => ({
        ...prev,
        address: location.address.street || prev.address,
        city: location.address.city || prev.city,
        zipCode: location.address.postalCode || prev.zipCode,
        country: location.address.country || prev.country
      }));
    }
    
    // Simulo kohën e dorëzimit
    const distance = Math.random() * 10 + 2; // 2-12 km
    const time = 30 + Math.ceil(distance / 5) * 10;
    setDeliveryTime(time);
  };

  const handleApplyCoupon = (coupon) => {
    setAppliedCoupon(coupon);
  };

  const validateForm = () => {
    const newErrors = {};

    // Validate shipping information
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10,}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Phone number must be at least 10 digits';
    }
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.zipCode.trim()) newErrors.zipCode = 'ZIP code is required';

    // Validate payment information based on method
    if (paymentMethod === 'card') {
      if (!formData.cardNumber.trim()) {
        newErrors.cardNumber = 'Card number is required';
      } else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) {
        newErrors.cardNumber = 'Card number must be 16 digits';
      }
      if (!formData.cardHolder.trim()) newErrors.cardHolder = 'Card holder name is required';
      if (!formData.expiryDate.trim()) {
        newErrors.expiryDate = 'Expiry date is required';
      } else if (!/^\d{2}\/\d{2}$/.test(formData.expiryDate)) {
        newErrors.expiryDate = 'Expiry date must be MM/YY';
      }
      if (!formData.cvv.trim()) {
        newErrors.cvv = 'CVV is required';
      } else if (!/^\d{3,4}$/.test(formData.cvv)) {
        newErrors.cvv = 'CVV must be 3 or 4 digits';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateDiscount = () => {
    let subtotal = getCartTotal();
    let discount = 0;

    if (appliedCoupon) {
      if (appliedCoupon.type === 'percentage') {
        discount = subtotal * (appliedCoupon.discount / 100);
      } else if (appliedCoupon.type === 'fixed') {
        discount = appliedCoupon.discount;
      }
    }

    return discount;
  };

  const calculateTotal = () => {
    const subtotal = getCartTotal();
    const discount = calculateDiscount();
    const taxableAmount = subtotal - discount;
    const tax = taxableAmount * 0.1;
    const total = taxableAmount + tax;

    return { subtotal, discount, tax, total };
  };

  const handlePlaceOrder = async () => {
    if (!validateForm()) {
      Alert.alert('Validation Error', 'Please check all fields and try again.');
      return;
    }

    if (!deliveryLocation) {
      Alert.alert('Location Required', 'Please select your delivery location');
      return;
    }

    setLoading(true);

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      const { subtotal, discount, tax, total } = calculateTotal();

      const orderData = {
        items: cartItems,
        shippingAddress: {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          zipCode: formData.zipCode,
          country: formData.country,
          coordinates: deliveryLocation?.coords
        },
        paymentMethod,
        coupon: appliedCoupon,
        subtotal,
        discount,
        tax,
        shipping: 0,
        total,
        notes: formData.notes,
        estimatedDelivery: deliveryTime ? 
          new Date(Date.now() + deliveryTime * 60000).toISOString() : 
          new Date(Date.now() + 24 * 60 * 60000).toISOString()
      };

      const order = createOrder(orderData);

      // Clear cart
      clearCart();

      // Navigate to order confirmation
      navigation.replace('OrderConfirmation', { orderId: order.id });

    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatCardNumber = (text) => {
    const cleaned = text.replace(/\s/g, '');
    const matches = cleaned.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];

    for (let i = 0; i < match.length; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(' ');
    } else {
      return text;
    }
  };

  const formatExpiryDate = (text) => {
    const cleaned = text.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return cleaned.substring(0, 2) + '/' + cleaned.substring(2, 4);
    }
    return cleaned;
  };

  const renderPaymentMethod = (method, label, icon, description) => (
    <TouchableOpacity
      style={[
        styles.paymentMethod,
        paymentMethod === method && styles.selectedPaymentMethod
      ]}
      onPress={() => setPaymentMethod(method)}
    >
      <View style={styles.paymentMethodLeft}>
        <Icon 
          name={icon} 
          size={24} 
          color={paymentMethod === method ? '#007AFF' : '#666'} 
        />
        <View style={styles.paymentMethodInfo}>
          <Text style={[
            styles.paymentMethodText,
            paymentMethod === method && styles.selectedPaymentMethodText
          ]}>
            {label}
          </Text>
          {description && (
            <Text style={styles.paymentMethodDescription}>{description}</Text>
          )}
        </View>
      </View>
      <View style={styles.paymentMethodRight}>
        {paymentMethod === method && (
          <Icon name="checkmark-circle" size={24} color="#007AFF" />
        )}
      </View>
    </TouchableOpacity>
  );

  const renderCardPayment = () => (
    <View style={styles.cardDetails}>
      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>Card Number</Text>
        <TextInput
          style={[styles.input, errors.cardNumber && styles.inputError]}
          placeholder="1234 5678 9012 3456"
          keyboardType="numeric"
          maxLength={19}
          value={formData.cardNumber}
          onChangeText={(text) => handleInputChange('cardNumber', formatCardNumber(text))}
        />
        {errors.cardNumber && <Text style={styles.errorText}>{errors.cardNumber}</Text>}
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>Card Holder Name</Text>
        <TextInput
          style={[styles.input, errors.cardHolder && styles.inputError]}
          placeholder="John Doe"
          value={formData.cardHolder}
          onChangeText={(text) => handleInputChange('cardHolder', text)}
        />
        {errors.cardHolder && <Text style={styles.errorText}>{errors.cardHolder}</Text>}
      </View>

      <View style={styles.row}>
        <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
          <Text style={styles.inputLabel}>Expiry Date</Text>
          <TextInput
            style={[styles.input, errors.expiryDate && styles.inputError]}
            placeholder="MM/YY"
            keyboardType="numeric"
            maxLength={5}
            value={formData.expiryDate}
            onChangeText={(text) => handleInputChange('expiryDate', formatExpiryDate(text))}
          />
          {errors.expiryDate && <Text style={styles.errorText}>{errors.expiryDate}</Text>}
        </View>

        <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
          <Text style={styles.inputLabel}>CVV</Text>
          <TextInput
            style={[styles.input, errors.cvv && styles.inputError]}
            placeholder="123"
            keyboardType="numeric"
            maxLength={4}
            secureTextEntry
            value={formData.cvv}
            onChangeText={(text) => handleInputChange('cvv', text.replace(/\D/g, ''))}
          />
          {errors.cvv && <Text style={styles.errorText}>{errors.cvv}</Text>}
        </View>
      </View>
    </View>
  );

  const { subtotal, discount, tax, total } = calculateTotal();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Location Selector - I RI */}
        <LocationSelector onLocationSelected={handleLocationSelected} />

        {/* Delivery Time - I RI */}
        {deliveryTime && (
          <View style={styles.deliveryTimeContainer}>
            <Icon name="time-outline" size={20} color="#007AFF" />
            <Text style={styles.deliveryTimeText}>
              Estimated delivery in {deliveryTime} minutes
            </Text>
          </View>
        )}

        {/* Shipping Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shipping Information</Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Full Name *</Text>
            <TextInput
              style={[styles.input, errors.fullName && styles.inputError]}
              placeholder="John Doe"
              value={formData.fullName}
              onChangeText={(text) => handleInputChange('fullName', text)}
            />
            {errors.fullName && <Text style={styles.errorText}>{errors.fullName}</Text>}
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
              <Text style={styles.inputLabel}>Email *</Text>
              <TextInput
                style={[styles.input, errors.email && styles.inputError]}
                placeholder="john@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                value={formData.email}
                onChangeText={(text) => handleInputChange('email', text)}
              />
              {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
            </View>

            <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
              <Text style={styles.inputLabel}>Phone *</Text>
              <TextInput
                style={[styles.input, errors.phone && styles.inputError]}
                placeholder="1234567890"
                keyboardType="phone-pad"
                value={formData.phone}
                onChangeText={(text) => handleInputChange('phone', text)}
              />
              {errors.phone && <Text style={styles.errorText}>{errors.phone}</Text>}
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Address *</Text>
            <TextInput
              style={[styles.input, errors.address && styles.inputError]}
              placeholder="123 Main St"
              value={formData.address}
              onChangeText={(text) => handleInputChange('address', text)}
            />
            {errors.address && <Text style={styles.errorText}>{errors.address}</Text>}
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
              <Text style={styles.inputLabel}>City *</Text>
              <TextInput
                style={[styles.input, errors.city && styles.inputError]}
                placeholder="New York"
                value={formData.city}
                onChangeText={(text) => handleInputChange('city', text)}
              />
              {errors.city && <Text style={styles.errorText}>{errors.city}</Text>}
            </View>

            <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
              <Text style={styles.inputLabel}>ZIP Code *</Text>
              <TextInput
                style={[styles.input, errors.zipCode && styles.inputError]}
                placeholder="10001"
                keyboardType="numeric"
                value={formData.zipCode}
                onChangeText={(text) => handleInputChange('zipCode', text)}
              />
              {errors.zipCode && <Text style={styles.errorText}>{errors.zipCode}</Text>}
            </View>
          </View>

          <TouchableOpacity 
            style={styles.saveInfoCheckbox}
            onPress={() => setSaveInfo(!saveInfo)}
          >
            <Icon 
              name={saveInfo ? 'checkbox' : 'square-outline'} 
              size={24} 
              color="#007AFF" 
            />
            <Text style={styles.saveInfoText}>Save this information for next time</Text>
          </TouchableOpacity>
        </View>

        {/* Coupon Input - I RI */}
        <CouponInput onApplyCoupon={handleApplyCoupon} />

        {/* Payment Method */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          
          {renderPaymentMethod('card', 'Credit / Debit Card', 'card-outline', 'Pay with Visa, Mastercard, Amex')}
          {renderPaymentMethod('paypal', 'PayPal', 'logo-paypal', 'Fast and secure')}
          {renderPaymentMethod('apple', 'Apple Pay', 'logo-apple', 'Pay with Touch ID or Face ID')}
          {renderPaymentMethod('google', 'Google Pay', 'logo-google', 'Fast checkout')}
          {renderPaymentMethod('cod', 'Cash on Delivery', 'cash-outline', 'Pay when you receive')}

          {paymentMethod === 'card' && renderCardPayment()}
        </View>

        {/* Additional Notes */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Additional Notes (Optional)</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Add any special instructions for delivery..."
            multiline
            numberOfLines={3}
            value={formData.notes}
            onChangeText={(text) => handleInputChange('notes', text)}
          />
        </View>

        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          
          {cartItems.map((item) => (
            <View key={item.id} style={styles.orderItem}>
              <View style={styles.orderItemInfo}>
                <Text style={styles.orderItemName} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={styles.orderItemQuantity}>x{item.quantity}</Text>
              </View>
              <Text style={styles.orderItemPrice}>
                ${(item.price * item.quantity).toFixed(2)}
              </Text>
            </View>
          ))}

          <View style={styles.divider} />

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Subtotal</Text>
            <Text style={styles.totalValue}>${subtotal.toFixed(2)}</Text>
          </View>

          {discount > 0 && (
            <View style={styles.totalRow}>
              <Text style={styles.discountLabel}>Discount ({appliedCoupon?.code})</Text>
              <Text style={styles.discountValue}>-${discount.toFixed(2)}</Text>
            </View>
          )}

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Shipping</Text>
            <Text style={styles.totalValue}>Free</Text>
          </View>

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Tax (10%)</Text>
            <Text style={styles.totalValue}>${tax.toFixed(2)}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.grandTotalRow}>
            <Text style={styles.grandTotalLabel}>Total</Text>
            <Text style={styles.grandTotalValue}>${total.toFixed(2)}</Text>
          </View>
        </View>

        {/* Place Order Button */}
        <TouchableOpacity
          style={[styles.placeOrderButton, loading && styles.placeOrderButtonDisabled]}
          onPress={handlePlaceOrder}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.placeOrderButtonText}>Place Order • ${total.toFixed(2)}</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    color: '#333',
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  inputError: {
    borderColor: '#ff4444',
  },
  errorText: {
    color: '#ff4444',
    fontSize: 12,
    marginTop: 4,
  },
  row: {
    flexDirection: 'row',
  },
  saveInfoCheckbox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  saveInfoText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
  },
  paymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#fff',
  },
  selectedPaymentMethod: {
    borderColor: '#007AFF',
    backgroundColor: '#f0f8ff',
  },
  paymentMethodLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  paymentMethodInfo: {
    marginLeft: 12,
    flex: 1,
  },
  paymentMethodText: {
    fontSize: 16,
    color: '#333',
  },
  selectedPaymentMethodText: {
    color: '#007AFF',
    fontWeight: '600',
  },
  paymentMethodDescription: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  paymentMethodRight: {
    marginLeft: 8,
  },
  cardDetails: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  orderItemInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  orderItemName: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  orderItemQuantity: {
    fontSize: 14,
    color: '#999',
    marginLeft: 8,
  },
  orderItemPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 12,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  totalLabel: {
    fontSize: 14,
    color: '#666',
  },
  totalValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  discountLabel: {
    fontSize: 14,
    color: '#4CAF50',
  },
  discountValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4CAF50',
  },
  grandTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  grandTotalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  grandTotalValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  placeOrderButton: {
    backgroundColor: '#007AFF',
    margin: 16,
    marginTop: 8,
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  placeOrderButtonDisabled: {
    backgroundColor: '#ccc',
  },
  placeOrderButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  deliveryTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    marginHorizontal: 16,
    marginBottom: 8,
    padding: 12,
    borderRadius: 8,
  },
  deliveryTimeText: {
    marginLeft: 8,
    color: '#4CAF50',
    fontSize: 14,
    fontWeight: '500',
  },
});

export default CheckoutScreen;