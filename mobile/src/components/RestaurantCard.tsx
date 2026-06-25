import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, useColorScheme } from 'react-native';

interface RestaurantCardProps {
  name: string;
  imageUrl: string;
  rating: number;
  deliveryTime: string;
  onPress: () => void;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ 
  name, 
  imageUrl, 
  rating, 
  deliveryTime, 
  onPress 
}) => {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  return (
    <TouchableOpacity 
      style={[styles.card, isDark ? styles.cardDark : styles.cardLight]} 
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Image source={{ uri: imageUrl }} style={styles.image} />
      <View style={styles.detailsContainer}>
        <Text style={[styles.title, isDark ? styles.textDark : styles.textLight]}>{name}</Text>
        <View style={styles.metadataRow}>
          <Text style={styles.ratingLabel}>★ {rating.toFixed(1)}</Text>
          <Text style={styles.spacer}>•</Text>
          <Text style={styles.timeLabel}>{deliveryTime}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    marginVertical: 8,
    marginHorizontal: 16,
    overflow: 'hidden',
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  cardLight: { backgroundColor: '#FFFFFF', shadowColor: '#000000' },
  cardDark: { backgroundColor: '#1A1A1A', shadowColor: '#000000' },
  image: { width: '100%', height: 160 },
  detailsContainer: { padding: 12 },
  title: { fontSize: 16, fontWeight: '700' },
  textLight: { color: '#111111' },
  textDark: { color: '#FFFFFF' },
  metadataRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  ratingLabel: { color: '#E67E22', fontWeight: 'bold', fontSize: 13 },
  spacer: { marginHorizontal: 6, color: '#7F8C8D' },
  timeLabel: { color: '#7F8C8D', fontSize: 13 }
});