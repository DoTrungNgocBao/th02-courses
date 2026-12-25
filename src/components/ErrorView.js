
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function ErrorView({
  message,
  onRetry,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.iconBox}>
        <Text style={styles.icon}>⚠️</Text>
      </View>

      <Text style={styles.title}>
        Kết nối thất bại
      </Text>

      <Text style={styles.description}>
        {message ||
          'Không thể kết nối với máy chủ.'}
      </Text>

      <View style={styles.guideBox}>
        <Text style={styles.guideTitle}>
          Hướng dẫn khắc phục
        </Text>

        <Text style={styles.guideText}>
          • Kiểm tra kết nối Wi-Fi hoặc 4G.
        </Text>

        <Text style={styles.guideText}>
          • Kiểm tra chế độ máy bay.
        </Text>

        <Text style={styles.guideText}>
          • Nhấn tải lại sau khi có Internet.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={onRetry}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>
          ↻ Tải lại dữ liệu
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 25,
  },

  iconBox: {
    width: 100,
    height: 100,
    backgroundColor: '#FEE2E2',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  icon: {
    fontSize: 48,
  },

  title: {
    fontSize: 25,
    color: '#B91C1C',
    fontWeight: '800',
    marginBottom: 12,
  },

  description: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 23,
    marginBottom: 22,
  },

  guideBox: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 25,
  },

  guideTitle: {
    fontSize: 16,
    color: '#0F172A',
    fontWeight: 'bold',
    marginBottom: 12,
  },

  guideText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 25,
  },

  button: {
    backgroundColor: '#2563EB',
    width: '100%',
    paddingVertical: 17,
    borderRadius: 15,
    alignItems: 'center',
  },

  buttonText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});
