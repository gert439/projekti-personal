import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  SafeAreaView
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useCart } from '../context/CartContext';

const ProductDetailScreen = ({ route, navigation }) => {
  const { product } = route.params;
  const { addToCart } = useCart();
  
  // Opsionet e zgjedhura
  const [selectedStorage, setSelectedStorage] = useState(product.specs.storage || '256GB');
  const [selectedColor, setSelectedColor] = useState(
    product.specs.colors?.[0] || 
    (product.brand === 'Apple' ? 'Natural Titanium' : 'Black')
  );
  const [selectedRam, setSelectedRam] = useState(product.specs.ram || '8GB');
  const [selectedWarranty, setSelectedWarranty] = useState('1 year');
  const [quantity, setQuantity] = useState(1);
  const [selectedInsurance, setSelectedInsurance] = useState(false);

  // Opsionet e disponueshme
  const storageOptions = ['128GB', '256GB', '512GB', '1TB'];
  const ramOptions = ['6GB', '8GB', '12GB', '16GB'];
  const warrantyOptions = [
    { label: '1 Year (Standard)', price: 0, value: '1 year' },
    { label: '2 Years +', price: 79, value: '2 years' },
    { label: '3 Years Premium', price: 129, value: '3 years' }
  ];
  
  // Ngjyrat e personalizuara për çdo brand
  const getBrandColors = (brand) => {
    const brandColorMap = {
      'Apple': [
        'Natural Titanium',
        'Blue Titanium',
        'White Titanium',
        'Black Titanium',
        'Midnight',
        'Starlight',
        'Product Red',
        'Deep Purple',
        'Gold',
        'Silver',
        'Space Gray',
        'Sierra Blue',
        'Alpine Green'
      ],
      'Samsung': [
        'Phantom Black',
        'Cream',
        'Green',
        'Lavender',
        'Graphite',
        'Sky Blue',
        'Lime',
        'Red',
        'Silver',
        'Violet',
        'Titanium Gray',
        'Titanium Black',
        'Titanium Violet',
        'Titanium Yellow',
        'Icy Blue',
        'Mint'
      ],
      'Google': [
        'Obsidian',
        'Porcelain',
        'Bay Blue',
        'Hazel',
        'Rose',
        'Charcoal',
        'Snow',
        'Sea',
        'Coral',
        'Lemongrass'
      ],
      'OnePlus': [
        'Flowy Emerald',
        'Silky Black',
        'Misty Green',
        'Tempest Gray',
        'Aqua Surge',
        'Gray Shimmer',
        'Voyager Black',
        'Emerald Dusk'
      ],
      'Xiaomi': [
        'Black',
        'White',
        'Jade Green',
        'Blue',
        'Purple',
        'Gold',
        'Gray',
        'Silver'
      ],
      'Nothing': [
        'Black',
        'White',
        'Dark Gray',
        'Light Gray'
      ],
      'Motorola': [
        'Black',
        'Blue',
        'Green',
        'Silver',
        'Violet',
        'Infinite Black',
        'Glacier Blue'
      ]
    };
    
    return brandColorMap[brand] || [
      'Black', 'White', 'Silver', 'Gold', 'Blue', 'Red', 'Purple', 'Green', 'Gray'
    ];
  };

  const colorOptions = product.specs.colors || getBrandColors(product.brand);

  // Aksesorë shtesë
  const accessories = [
    { id: 1, name: 'Original Charger', price: 29, selected: false },
    { id: 2, name: 'Wireless Earbuds', price: 79, selected: false },
    { id: 3, name: 'Tempered Glass', price: 9, selected: false },
    { id: 4, name: 'Protective Case', price: 19, selected: false },
    { id: 5, name: 'Fast Charger 65W', price: 49, selected: false },
    { id: 6, name: 'Phone Stand', price: 15, selected: false }
  ];

  const [selectedAccessories, setSelectedAccessories] = useState([]);

  const toggleAccessory = (accessory) => {
    setSelectedAccessories(prev => {
      const exists = prev.find(a => a.id === accessory.id);
      if (exists) {
        return prev.filter(a => a.id !== accessory.id);
      } else {
        return [...prev, accessory];
      }
    });
  };

  const calculateTotal = () => {
    let total = product.price * quantity;
    
    // Shto koston e garancisë
    const warrantyCost = warrantyOptions.find(w => w.value === selectedWarranty)?.price || 0;
    total += warrantyCost;
    
    // Shto koston e aksesorëve
    selectedAccessories.forEach(acc => {
      total += acc.price;
    });
    
    // Shto insurance nëse është zgjedhur
    if (selectedInsurance) {
      total += 49;
    }
    
    return total;
  };

  const handleAddToCart = () => {
    if (!product.inStock) {
      Alert.alert('Out of Stock', 'This product is currently unavailable');
      return;
    }

    const customizedProduct = {
      ...product,
      selectedStorage,
      selectedColor,
      selectedRam,
      selectedWarranty,
      selectedAccessories,
      selectedInsurance,
      customPrice: calculateTotal()
    };

    addToCart(customizedProduct);
    
    Alert.alert(
      'Added to Cart',
      `${product.name} (${selectedColor}, ${selectedStorage}) has been added with your customizations`,
      [
        { text: 'Continue Shopping', style: 'cancel' },
        { text: 'View Cart', onPress: () => navigation.navigate('Cart') }
      ]
    );
  };

  // Funksioni për të marrë kodin e ngjyrës bazuar në emër
  const getColorCode = (colorName) => {
    const colorMap = {
      // Apple Titanium Colors
      'Natural Titanium': '#8B8B7A',
      'Blue Titanium': '#4A6FA5',
      'White Titanium': '#F5F5F5',
      'Black Titanium': '#2C2C2C',
      
      // Apple Standard
      'Midnight': '#191970',
      'Starlight': '#F8F9FA',
      'Product Red': '#E30022',
      'Deep Purple': '#36013F',
      'Gold': '#FFD700',
      'Silver': '#C0C0C0',
      'Space Gray': '#4A4A4A',
      'Sierra Blue': '#9BB5D8',
      'Alpine Green': '#556B2F',
      
      // Samsung
      'Phantom Black': '#0D0D0D',
      'Cream': '#FFFDD0',
      'Green': '#008000',
      'Lavender': '#E6E6FA',
      'Graphite': '#41424C',
      'Sky Blue': '#87CEEB',
      'Lime': '#00FF00',
      'Red': '#FF0000',
      'Violet': '#EE82EE',
      'Titanium Gray': '#878681',
      'Titanium Black': '#2C2C2C',
      'Titanium Violet': '#8F6A8F',
      'Titanium Yellow': '#FFD700',
      'Icy Blue': '#A5F2F3',
      'Mint': '#98FB98',
      
      // Google
      'Obsidian': '#0B1020',
      'Porcelain': '#F5F5F5',
      'Bay Blue': '#4A6FA5',
      'Hazel': '#8E7618',
      'Rose': '#FFC0CB',
      'Charcoal': '#36454F',
      'Snow': '#FFFAFA',
      'Sea': '#2E8B57',
      'Coral': '#FF7F50',
      'Lemongrass': '#CCCC66',
      
      // OnePlus
      'Flowy Emerald': '#50C878',
      'Silky Black': '#1A1A1A',
      'Misty Green': '#7CB9E8',
      'Tempest Gray': '#6D6D6D',
      'Aqua Surge': '#00FFFF',
      'Gray Shimmer': '#BEBEBE',
      'Voyager Black': '#1C1C1C',
      'Emerald Dusk': '#046307',
      
      // Xiaomi
      'Black': '#000000',
      'White': '#FFFFFF',
      'Jade Green': '#00A86B',
      'Blue': '#0000FF',
      'Purple': '#800080',
      'Gray': '#808080',
      
      // Nothing
      'Dark Gray': '#2F4F4F',
      'Light Gray': '#D3D3D3',
      
      // Motorola
      'Infinite Black': '#1C1C1C',
      'Glacier Blue': '#B0E0E6',
      
      // Basic colors (fallback)
      'Black': '#000000',
      'White': '#FFFFFF',
      'Silver': '#C0C0C0',
      'Gold': '#FFD700',
      'Blue': '#0000FF',
      'Red': '#FF0000',
      'Purple': '#800080',
      'Green': '#008000',
      'Yellow': '#FFFF00',
      'Orange': '#FFA500',
      'Pink': '#FFC0CB',
      'Brown': '#A52A2A',
      'Gray': '#808080',
      'Grey': '#808080'
    };
    
    return colorMap[colorName] || colorMap[colorName.split(' ').pop()] || '#808080';
  };

  // Përcakto ngjyrën e tekstit bazuar në background
  const getTextColor = (bgColor) => {
    // Konverto hex në RGB
    const hex = bgColor.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    
    // Llogarit luminancën
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    
    return luminance > 0.5 ? '#000000' : '#FFFFFF';
  };

  // Render çdo opsion ngjyre
  const renderColorOption = (colorName) => {
    const colorCode = getColorCode(colorName);
    const textColor = getTextColor(colorCode);

    return (
      <TouchableOpacity
        key={colorName}
        style={[
          styles.colorOption,
          { backgroundColor: colorCode },
          selectedColor === colorName && styles.selectedColorOption
        ]}
        onPress={() => setSelectedColor(colorName)}
      >
        <Text style={[styles.colorText, { color: textColor }]}>
          {colorName}
        </Text>
        {selectedColor === colorName && (
          <View style={styles.colorCheckmark}>
            <Icon name="checkmark" size={12} color="#fff" />
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Imazhi i produktit */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: product.image }} style={styles.image} />
          {product.discount > 0 && (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>-{product.discount}%</Text>
            </View>
          )}
          {!product.inStock && (
            <View style={styles.outOfStockBadge}>
              <Text style={styles.outOfStockText}>Out of Stock</Text>
            </View>
          )}
        </View>

        {/* Detajet e produktit */}
        <View style={styles.detailsContainer}>
          <Text style={styles.brand}>{product.brand}</Text>
          <Text style={styles.name}>{product.name}</Text>

          {/* Rating dhe reviews */}
          <View style={styles.ratingRow}>
            <View style={styles.ratingContainer}>
              <Icon name="star" size={20} color="#FFD700" />
              <Text style={styles.rating}>{product.rating}</Text>
            </View>
            <Text style={styles.reviews}>({product.reviews} reviews)</Text>
          </View>

          {/* Çmimi */}
          <View style={styles.priceContainer}>
            <Text style={styles.price}>${product.price}</Text>
            {product.oldPrice && (
              <Text style={styles.oldPrice}>${product.oldPrice}</Text>
            )}
          </View>

          <Text style={styles.description}>{product.description}</Text>

          {/* Zgjedhja e ngjyrës - VERSIONI I RI */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Choose Color</Text>
            <Text style={styles.selectedValue}>Selected: {selectedColor}</Text>
            <View style={styles.colorsContainer}>
              {colorOptions.map(color => renderColorOption(color))}
            </View>
          </View>

          {/* Zgjedhja e storage */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Storage</Text>
            <View style={styles.optionsGrid}>
              {storageOptions.map((storage) => (
                <TouchableOpacity
                  key={storage}
                  style={[
                    styles.optionChip,
                    selectedStorage === storage && styles.selectedOption
                  ]}
                  onPress={() => setSelectedStorage(storage)}
                >
                  <Text style={[
                    styles.optionText,
                    selectedStorage === storage && styles.selectedOptionText
                  ]}>{storage}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Zgjedhja e RAM */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>RAM</Text>
            <View style={styles.optionsGrid}>
              {ramOptions.map((ram) => (
                <TouchableOpacity
                  key={ram}
                  style={[
                    styles.optionChip,
                    selectedRam === ram && styles.selectedOption
                  ]}
                  onPress={() => setSelectedRam(ram)}
                >
                  <Text style={[
                    styles.optionText,
                    selectedRam === ram && styles.selectedOptionText
                  ]}>{ram}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Zgjedhja e garancisë */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Warranty</Text>
            {warrantyOptions.map((warranty) => (
              <TouchableOpacity
                key={warranty.value}
                style={[
                  styles.warrantyOption,
                  selectedWarranty === warranty.value && styles.selectedWarranty
                ]}
                onPress={() => setSelectedWarranty(warranty.value)}
              >
                <View style={styles.warrantyLeft}>
                  <Text style={[
                    styles.warrantyText,
                    selectedWarranty === warranty.value && styles.selectedWarrantyText
                  ]}>
                    {warranty.label}
                  </Text>
                </View>
                <Text style={[
                  styles.warrantyPrice,
                  selectedWarranty === warranty.value && styles.selectedWarrantyText
                ]}>
                  {warranty.price === 0 ? 'Free' : `+$${warranty.price}`}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Aksesorë shtesë */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Add Accessories</Text>
            {accessories.map((accessory) => (
              <TouchableOpacity
                key={accessory.id}
                style={[
                  styles.accessoryOption,
                  selectedAccessories.find(a => a.id === accessory.id) && styles.selectedAccessory
                ]}
                onPress={() => toggleAccessory(accessory)}
              >
                <View style={styles.accessoryLeft}>
                  <Icon 
                    name={selectedAccessories.find(a => a.id === accessory.id) ? 'checkbox' : 'square-outline'} 
                    size={22} 
                    color={selectedAccessories.find(a => a.id === accessory.id) ? '#007AFF' : '#999'} 
                  />
                  <Text style={styles.accessoryName}>{accessory.name}</Text>
                </View>
                <Text style={styles.accessoryPrice}>+${accessory.price}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Insurance option */}
          <View style={styles.section}>
            <TouchableOpacity
              style={styles.insuranceOption}
              onPress={() => setSelectedInsurance(!selectedInsurance)}
            >
              <View style={styles.insuranceLeft}>
                <Icon 
                  name={selectedInsurance ? 'checkbox' : 'square-outline'} 
                  size={24} 
                  color={selectedInsurance ? '#007AFF' : '#999'} 
                />
                <View>
                  <Text style={styles.insuranceTitle}>Device Insurance</Text>
                  <Text style={styles.insuranceSubtitle}>Coverage for accidental damage, theft & loss</Text>
                </View>
              </View>
              <Text style={styles.insurancePrice}>+$49</Text>
            </TouchableOpacity>
          </View>

          {/* Quantity selector */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quantity</Text>
            <View style={styles.quantityContainer}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Icon name="remove-outline" size={24} color="#007AFF" />
              </TouchableOpacity>
              <Text style={styles.quantity}>{quantity}</Text>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => setQuantity(quantity + 1)}
              >
                <Icon name="add-outline" size={24} color="#007AFF" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Price summary */}
          <View style={styles.priceSummary}>
            <Text style={styles.summaryTitle}>Price Summary</Text>
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Base Price:</Text>
              <Text style={styles.summaryValue}>${product.price}</Text>
            </View>
            
            {selectedWarranty !== '1 year' && (
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Warranty:</Text>
                <Text style={styles.summaryValue}>
                  +${warrantyOptions.find(w => w.value === selectedWarranty)?.price}
                </Text>
              </View>
            )}
            
            {selectedAccessories.length > 0 && (
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Accessories:</Text>
                <Text style={styles.summaryValue}>
                  +${selectedAccessories.reduce((sum, a) => sum + a.price, 0)}
                </Text>
              </View>
            )}
            
            {selectedInsurance && (
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Insurance:</Text>
                <Text style={styles.summaryValue}>+$49</Text>
              </View>
            )}
            
            {quantity > 1 && (
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Quantity:</Text>
                <Text style={styles.summaryValue}>x{quantity}</Text>
              </View>
            )}
            
            <View style={styles.divider} />
            
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total:</Text>
              <Text style={styles.totalAmount}>${calculateTotal().toFixed(2)}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Add to cart button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.addToCartButton, !product.inStock && styles.disabledButton]}
          onPress={handleAddToCart}
          disabled={!product.inStock}
        >
          <Icon name="cart-outline" size={24} color="#fff" />
          <Text style={styles.addToCartText}>
            Add to Cart • ${calculateTotal().toFixed(2)}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  imageContainer: {
    backgroundColor: '#f5f5f5',
    padding: 20,
    alignItems: 'center',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 300,
    resizeMode: 'contain',
  },
  discountBadge: {
    position: 'absolute',
    top: 20,
    left: 20,
    backgroundColor: '#FF3B30',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  discountText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  outOfStockBadge: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  outOfStockText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  detailsContainer: {
    padding: 20,
  },
  brand: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  rating: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 4,
  },
  reviews: {
    fontSize: 14,
    color: '#666',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  oldPrice: {
    fontSize: 18,
    color: '#999',
    textDecorationLine: 'line-through',
    marginLeft: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
    marginBottom: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  selectedValue: {
    fontSize: 14,
    color: '#007AFF',
    marginBottom: 12,
    fontWeight: '500',
  },
  colorsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginHorizontal: -4,
  },
  colorOption: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 70,
    marginHorizontal: 4,
    marginBottom: 8,
    position: 'relative',
  },
  selectedColorOption: {
    borderColor: '#007AFF',
    borderWidth: 3,
    transform: [{ scale: 1.05 }],
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  colorText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  colorCheckmark: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#007AFF',
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  optionChip: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    backgroundColor: '#f5f5f5',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    minWidth: 80,
    alignItems: 'center',
  },
  selectedOption: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  optionText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  selectedOptionText: {
    color: '#fff',
  },
  warrantyOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    marginBottom: 8,
  },
  selectedWarranty: {
    borderColor: '#007AFF',
    backgroundColor: '#f0f8ff',
  },
  warrantyLeft: {
    flex: 1,
  },
  warrantyText: {
    fontSize: 16,
    color: '#333',
  },
  warrantyPrice: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
  },
  selectedWarrantyText: {
    color: '#007AFF',
    fontWeight: '600',
  },
  accessoryOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    marginBottom: 8,
  },
  selectedAccessory: {
    borderColor: '#007AFF',
    backgroundColor: '#f0f8ff',
  },
  accessoryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  accessoryName: {
    fontSize: 16,
    color: '#333',
  },
  accessoryPrice: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
  },
  insuranceOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    borderColor: '#007AFF',
    borderRadius: 12,
    backgroundColor: '#f0f8ff',
  },
  insuranceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  insuranceTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  insuranceSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  insurancePrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  quantityButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  quantity: {
    fontSize: 20,
    fontWeight: '600',
    minWidth: 50,
    textAlign: 'center',
  },
  priceSummary: {
    backgroundColor: '#f8f9ff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '500',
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
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  totalAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    backgroundColor: '#fff',
  },
  addToCartButton: {
    backgroundColor: '#007AFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 10,
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  addToCartText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default ProductDetailScreen;