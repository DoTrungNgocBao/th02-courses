
import React, {
  useState,
  useEffect,
  useCallback,
} from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ScrollView,
  StyleSheet,
  RefreshControl,
} from 'react-native';

import CourseCard from '../components/CourseCard';
import LoadingView from '../components/LoadingView';
import ErrorView from '../components/ErrorView';
import { fetchCourses } from '../services/courseApi';

const categories = [
  'Tất cả',
  'Di động',
  'Lập trình',
  'Thiết kế',
  'Backend',
];

export default function CourseListScreen() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tất cả');

  const loadCourses = useCallback(async (refresh = false) => {
    if (refresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError('');

    try {
      const result = await fetchCourses();
      setCourses(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  const normalizeText = (value) =>
    String(value || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');

  const filteredCourses = courses.filter((course) => {
    const keyword = normalizeText(search.trim());

    const matchSearch =
      normalizeText(course.title).includes(keyword) ||
      normalizeText(course.category).includes(keyword) ||
      normalizeText(course.description).includes(keyword);

    const matchCategory =
      category === 'Tất cả' ||
      course.category === category;

    return matchSearch && matchCategory;
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>NB</Text>
          </View>

          <View style={styles.profile}>
            <Text style={styles.welcome}>Xin chào!</Text>
            <Text style={styles.student}>
              Đỗ Trung Ngọc Bảo
            </Text>
          </View>

          <TouchableOpacity
            style={styles.reloadButton}
            onPress={() => loadCourses()}
            disabled={loading || refreshing}
          >
            <Text style={styles.reloadText}>↻</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.brand}>BAO COURSE</Text>

        <Text style={styles.slogan}>
          Học hôm nay, dẫn đầu ngày mai.
        </Text>

        <View style={styles.apiBadge}>
          <Text style={styles.apiText}>
            REST API • REACT NATIVE • TH02
          </Text>
        </View>
      </View>

      {loading ? (
        <LoadingView />
      ) : error ? (
        <ErrorView
          message={error}
          onRetry={() => loadCourses()}
        />
      ) : (
        <View style={styles.body}>
          <View style={styles.stats}>
            <View style={styles.statCard}>
              <Text style={styles.statIcon}>📚</Text>
              <Text style={styles.statNumber}>
                {courses.length}
              </Text>
              <Text style={styles.statLabel}>
                Khóa học
              </Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statIcon}>🎯</Text>
              <Text style={styles.statNumber}>
                {new Set(courses.map(c => c.category)).size}
              </Text>
              <Text style={styles.statLabel}>
                Danh mục
              </Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statIcon}>🌐</Text>
              <Text style={styles.online}>Online</Text>
              <Text style={styles.statLabel}>
                REST API
              </Text>
            </View>
          </View>

          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>⌕</Text>

            <TextInput
              style={styles.searchInput}
              placeholder="Tìm kiếm khóa học..."
              placeholderTextColor="#94A3B8"
              value={search}
              onChangeText={setSearch}
            />

            {search.length > 0 && (
              <TouchableOpacity
                onPress={() => setSearch('')}
              >
                <Text style={styles.clearText}>✕</Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.filterContainer}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterList}
            >
              {categories.map((item) => (
                <TouchableOpacity
                  key={item}
                  onPress={() => setCategory(item)}
                  style={[
                    styles.filterButton,
                    category === item &&
                      styles.activeFilter,
                  ]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      category === item &&
                        styles.activeFilterText,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={styles.listHeading}>
            <Text style={styles.listTitle}>
              Khám phá khóa học
            </Text>

            <Text style={styles.resultCount}>
              {filteredCourses.length} kết quả
            </Text>
          </View>

          <FlatList
            data={filteredCourses}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
              <CourseCard course={item} />
            )}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() => loadCourses(true)}
                colors={['#2563EB']}
                tintColor="#2563EB"
              />
            }
            ListEmptyComponent={
              <View style={styles.emptyBox}>
                <Text style={styles.emptyIcon}>🔍</Text>

                <Text style={styles.emptyTitle}>
                  Không tìm thấy khóa học
                </Text>

                <Text style={styles.emptyText}>
                  Hãy thử từ khóa hoặc danh mục khác.
                </Text>

                <TouchableOpacity
                  style={styles.resetButton}
                  onPress={() => {
                    setSearch('');
                    setCategory('Tất cả');
                  }}
                >
                  <Text style={styles.resetText}>
                    Xóa bộ lọc
                  </Text>
                </TouchableOpacity>
              </View>
            }
          />
        </View>
      )}

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          BAO COURSE © 2026 • TH02
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },

  header: {
    backgroundColor: '#172554',
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 24,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    fontSize: 19,
    fontWeight: '900',
    color: '#FFFFFF',
  },

  profile: {
    flex: 1,
    marginLeft: 12,
  },

  welcome: {
    fontSize: 12,
    color: '#BFDBFE',
  },

  student: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 3,
  },

  reloadButton: {
    width: 43,
    height: 43,
    backgroundColor: '#1E40AF',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  reloadText: {
    color: '#FFFFFF',
    fontSize: 28,
  },

  brand: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: 2,
  },

  slogan: {
    color: '#BFDBFE',
    fontSize: 15,
    marginTop: 7,
  },

  apiBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#1E40AF',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    marginTop: 14,
  },

  apiText: {
    color: '#DBEAFE',
    fontSize: 10,
    fontWeight: 'bold',
  },

  body: {
    flex: 1,
  },

  stats: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginTop: 15,
    gap: 9,
  },

  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  statIcon: {
    fontSize: 22,
    marginBottom: 5,
  },

  statNumber: {
    fontSize: 23,
    fontWeight: '900',
    color: '#1D4ED8',
  },

  statLabel: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 4,
  },

  online: {
    color: '#16A34A',
    fontWeight: '800',
    fontSize: 17,
    marginTop: 4,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 15,
    paddingHorizontal: 15,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },

  searchIcon: {
    fontSize: 29,
    color: '#2563EB',
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#0F172A',
    paddingVertical: 13,
  },

  clearText: {
    fontSize: 18,
    color: '#64748B',
    padding: 5,
  },

  filterContainer: {
    marginTop: 13,
  },

  filterList: {
    paddingHorizontal: 16,
    gap: 8,
  },

  filterButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  activeFilter: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },

  filterText: {
    color: '#475569',
    fontSize: 13,
    fontWeight: '600',
  },

  activeFilterText: {
    color: '#FFFFFF',
  },

  listHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 17,
    marginTop: 18,
    marginBottom: 12,
  },

  listTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#0F172A',
  },

  resultCount: {
    fontSize: 12,
    color: '#2563EB',
    fontWeight: '600',
  },

  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 15,
    flexGrow: 1,
  },

  emptyBox: {
    alignItems: 'center',
    paddingVertical: 35,
    paddingHorizontal: 15,
  },

  emptyIcon: {
    fontSize: 45,
    marginBottom: 15,
  },

  emptyTitle: {
    color: '#0F172A',
    fontSize: 19,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  emptyText: {
    color: '#64748B',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10,
  },

  resetButton: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 20,
  },

  resetText: {
    color: '#1D4ED8',
    fontWeight: 'bold',
  },

  footer: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },

  footerText: {
    color: '#94A3B8',
    fontSize: 11,
  },
});
