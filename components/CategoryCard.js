import React from 'react';
import {
  TouchableOpacity,
  Text,
  Image,
  StyleSheet,
  View
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

// Icons për kategoritë (mund të përdorësh ikona ose imazhe)
const categoryIcons = {
  Apple: { icon: 'logo-apple', color: '#000' },
  Samsung: { icon: 'phone-portrait', color: '#1428A0' },
  Google: { icon: 'logo-google', color: '#4285F4' },
  OnePlus: { icon: 'add', color: '#EB0029' },
  Xiaomi: { icon: 'phone-portrait', color: '#FF6900' },
  Nothing: { icon: 'phone-portrait', color: '#000' },
  Motorola: { icon: 'phone-portrait', color: '#5C068C' },
  All: { icon: 'grid', color: '#666' }
};

const CategoryCard = ({ category, selected, onPress, count }) => {
  const iconData = categoryIcons[category] || { icon: 'phone-portrait', color: '#666' };

  return (
    <TouchableOpacity
      style={[styles.card, selected && styles.selectedCard]}
      onPress={onPress}
    >
      <View style={[styles.iconContainer, { backgroundColor: iconData.color + '20' }]}>
        <Icon name={iconData.icon} size={24} color={iconData.color} />
      </View>
      <Text style={[styles.categoryName, selected && styles.selectedText]}>
        {category}
      </Text>
      {count !== undefined && (
        <View style={[styles.countBadge, selected && styles.selectedCountBadge]}>
          <Text style={[styles.countText, selected && styles.selectedCountText]}>
            {count}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#fff',
    marginRight: 12,
    minWidth: 80,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  selectedCard: {
    backgroundColor: '#007AFF',
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  selectedText: {
    color: '#fff',
  },
  countBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    backgroundColor: '#f0f0f0',
  },
  selectedCountBadge: {
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  countText: {
    fontSize: 10,
    color: '#666',
  },
  selectedCountText: {
    color: '#fff',
  },
});

export default CategoryCard;