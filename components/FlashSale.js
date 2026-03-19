import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const FlashSale = ({ product, onPress }) => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.header}>
        <Icon name="flash" size={20} color="#FF3B30" />
        <Text style={styles.flashText}>Flash Sale</Text>
      </View>

      <View style={styles.content}>
        <Image source={{ uri: product.image }} style={styles.image} />
        
        <View style={styles.details}>
          <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
          
          <View style={styles.priceContainer}>
            <Text style={styles.price}>${product.price}</Text>
            <Text style={styles.oldPrice}>${product.oldPrice}</Text>
          </View>

          <View style={styles.progressBar}>
            <View style={[styles.progress, { width: '70%' }]} />
          </View>
          <Text style={styles.soldText}>Sold: 70%</Text>
        </View>
      </View>

      <View style={styles.timerContainer}>
        <Text style={styles.timerLabel}>Ends in:</Text>
        <View style={styles.timer}>
          <View style={styles.timeBox}>
            <Text style={styles.timeText}>{String(timeLeft.hours).padStart(2, '0')}</Text>
          </View>
          <Text style={styles.separator}>:</Text>
          <View style={styles.timeBox}>
            <Text style={styles.timeText}>{String(timeLeft.minutes).padStart(2, '0')}</Text>
          </View>
          <Text style={styles.separator}>:</Text>
          <View style={styles.timeBox}>
            <Text style={styles.timeText}>{String(timeLeft.seconds).padStart(2, '0')}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  flashText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FF3B30',
    marginLeft: 5,
  },
  content: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  details: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF3B30',
  },
  oldPrice: {
    fontSize: 12,
    color: '#999',
    textDecorationLine: 'line-through',
    marginLeft: 8,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#f0f0f0',
    borderRadius: 2,
    marginBottom: 4,
  },
  progress: {
    height: '100%',
    backgroundColor: '#FF3B30',
    borderRadius: 2,
  },
  soldText: {
    fontSize: 10,
    color: '#666',
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 8,
  },
  timerLabel: {
    fontSize: 12,
    color: '#666',
  },
  timer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeBox: {
    backgroundColor: '#1a1a1a',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  timeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  separator: {
    marginHorizontal: 2,
    color: '#333',
  },
});

export default FlashSale;