
import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
} from 'react-native';

export default function CourseCard({ course }) {
  if (!course) return null;

  const formatPrice = (price) =>
    Number(price).toLocaleString('vi-VN') + ' đ';

  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: course.image }}
          style={styles.image}
          resizeMode="contain"
        />

        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>
            {course.category}
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>
          {course.title}
        </Text>

        <Text style={styles.instructor}>
          🎓 {course.instructor}
        </Text>

        <Text style={styles.description}>
          {course.description}
        </Text>

        <View style={styles.infoRow}>
          <Text style={styles.info}>
            🕒 {course.duration}
          </Text>

          <Text style={styles.info}>
            📚 {course.lessons} bài
          </Text>

          <Text style={styles.rating}>
            ⭐ {Number(course.rating).toFixed(1)}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.footer}>
          <View>
            <Text style={styles.priceLabel}>
              Học phí
            </Text>

            <Text style={styles.price}>
              {formatPrice(course.price)}
            </Text>
          </View>

          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>
              Đang mở
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    marginBottom: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 4,
    shadowColor: '#0F172A',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },

  imageContainer: {
    height: 155,
    backgroundColor: '#E0F2FE',
    justifyContent: 'center',
    alignItems: 'center',
  },

  image: {
    width: '85%',
    height: 140,
  },

  categoryBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#1D4ED8',
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 20,
  },

  categoryText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },

  content: {
    padding: 17,
  },

  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 8,
  },

  instructor: {
    color: '#2563EB',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 10,
  },

  description: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 21,
    marginBottom: 15,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },

  info: {
    color: '#475569',
    fontSize: 12,
    fontWeight: '600',
  },

  rating: {
    color: '#D97706',
    fontSize: 13,
    fontWeight: 'bold',
  },

  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 15,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  priceLabel: {
    fontSize: 12,
    color: '#94A3B8',
    marginBottom: 4,
  },

  price: {
    fontSize: 23,
    fontWeight: '800',
    color: '#1D4ED8',
  },

  statusBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 12,
  },

  statusText: {
    color: '#15803D',
    fontSize: 13,
    fontWeight: 'bold',
  },
});
