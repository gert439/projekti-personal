import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  ScrollView
} from 'react-native';
import Slider from '@react-native-community/slider';
import Icon from 'react-native-vector-icons/Ionicons';
import { useFilters } from '../context/FilterContext';
import { colors, globalStyles, spacing, borderRadius } from '../styles/globalStyles';

const FilterScreen = ({ visible, onClose }) => {
  const {
    filters,
    toggleBrand,
    setPriceRange,
    toggleCategory,
    toggleInStock,
    setRating,
    setSortBy,
    resetFilters
  } = useFilters();

  const [tempPriceRange, setTempPriceRange] = useState(filters.priceRange || [0, 2000]);

  const brands = ['Apple', 'Samsung', 'Google', 'OnePlus', 'Xiaomi', 'Nothing', 'Motorola'];

  const categories = ['iPhone', 'Samsung', 'Google', 'OnePlus', 'Xiaomi', 'Nothing', 'Motorola'];

  const ratings = [4.5, 4, 3.5, 3];

  const sortOptions = [
    { value: 'featured', label: 'Featured' },
    { value: 'priceLow', label: 'Price: Low to High' },
    { value: 'priceHigh', label: 'Price: High to Low' },
    { value: 'rating', label: 'Top Rated' },
    { value: 'newest', label: 'Newest First' }
  ];

  const applyFilters = () => {
    setPriceRange(tempPriceRange[0], tempPriceRange[1]);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>

          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Filters</Text>

            <TouchableOpacity onPress={onClose}>
              <Icon name="close" size={24} color="#333" />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>

            {/* Sort */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Sort By</Text>

              <View style={styles.optionsGrid}>
                {sortOptions.map(option => (
                  <TouchableOpacity
                    key={option.value}
                    style={[
                      styles.optionChip,
                      filters.sortBy === option.value && styles.selectedChip
                    ]}
                    onPress={() => setSortBy(option.value)}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        filters.sortBy === option.value && styles.selectedText
                      ]}
                    >
                      {option.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Price */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Price Range</Text>

              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>${tempPriceRange[0]}</Text>
                <Text style={styles.priceLabel}>${tempPriceRange[1]}</Text>
              </View>

              <Slider
                minimumValue={0}
                maximumValue={2000}
                value={tempPriceRange[0]}
                onValueChange={(value) =>
                  setTempPriceRange([value, tempPriceRange[1]])
                }
                minimumTrackTintColor={colors.primary}
              />

              <Slider
                minimumValue={0}
                maximumValue={2000}
                value={tempPriceRange[1]}
                onValueChange={(value) =>
                  setTempPriceRange([tempPriceRange[0], value])
                }
                minimumTrackTintColor={colors.primary}
              />
            </View>

            {/* Brands */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Brands</Text>

              <View style={styles.optionsGrid}>
                {brands.map(brand => (
                  <TouchableOpacity
                    key={brand}
                    style={[
                      styles.optionChip,
                      filters.brand?.includes(brand) && styles.selectedChip
                    ]}
                    onPress={() => toggleBrand(brand)}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        filters.brand?.includes(brand) && styles.selectedText
                      ]}
                    >
                      {brand}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Categories */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Categories</Text>

              <View style={styles.optionsGrid}>
                {categories.map(category => (
                  <TouchableOpacity
                    key={category}
                    style={[
                      styles.optionChip,
                      filters.categories?.includes(category) && styles.selectedChip
                    ]}
                    onPress={() => toggleCategory(category)}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        filters.categories?.includes(category) && styles.selectedText
                      ]}
                    >
                      {category}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Rating */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Rating</Text>

              <View style={styles.optionsGrid}>
                {ratings.map(rating => (
                  <TouchableOpacity
                    key={rating}
                    style={[
                      styles.optionChip,
                      filters.rating === rating && styles.selectedChip
                    ]}
                    onPress={() => setRating(rating)}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        filters.rating === rating && styles.selectedText
                      ]}
                    >
                      {rating}+ ⭐
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Buttons */}
            <View style={styles.buttons}>
              <TouchableOpacity
                style={styles.resetButton}
                onPress={resetFilters}
              >
                <Text style={styles.resetText}>Reset</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.applyButton}
                onPress={applyFilters}
              >
                <Text style={styles.applyText}>Apply</Text>
              </TouchableOpacity>
            </View>

          </ScrollView>

        </View>
      </View>
    </Modal>
  );
};

export default FilterScreen;

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: '#00000060',
    justifyContent: 'flex-end'
  },

  modalContent: {
    backgroundColor: 'white',
    height: '85%',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold'
  },

  section: {
    marginTop: 25
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10
  },

  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap'
  },

  optionChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#eee',
    margin: 5
  },

  selectedChip: {
    backgroundColor: colors.primary
  },

  optionText: {
    color: '#333'
  },

  selectedText: {
    color: 'white'
  },

  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  priceLabel: {
    fontSize: 16,
    fontWeight: '500'
  },

  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30
  },

  resetButton: {
    padding: 14,
    borderRadius: 10,
    backgroundColor: '#eee',
    flex: 1,
    marginRight: 10
  },

  applyButton: {
    padding: 14,
    borderRadius: 10,
    backgroundColor: colors.primary,
    flex: 1
  },

  resetText: {
    textAlign: 'center',
    fontWeight: '600'
  },

  applyText: {
    textAlign: 'center',
    color: 'white',
    fontWeight: '600'
  }
});