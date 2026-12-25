
import React from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

export default function LoadingView() {
  return (
    <View style={styles.container}>
      <View style={styles.iconBox}>
        <ActivityIndicator
          size="large"
          color="#2563EB"
        />
      </View>

      <Text style={styles.title}>
        Đang tải khóa học
      </Text>

      <Text style={styles.description}>
        BAO COURSE đang kết nối với máy chủ.
        Vui lòng chờ trong giây lát...
      </Text>

      <View style={styles.badge}>
        <Text style={styles.badgeText}>
          REST API • JSON
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#F8FAFC',
  },

  iconBox: {
    width: 95,
    height: 95,
    borderRadius: 30,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
  },

  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 12,
  },

  description: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 24,
  },

  badge: {
    backgroundColor: '#E0E7FF',
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    marginTop: 22,
  },

  badgeText: {
    color: '#4338CA',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
