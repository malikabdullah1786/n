import CategoryChip from '@/components/ui/CategoryChip';
import PostCard from '@/components/ui/PostCard';
import SearchBar from '@/components/ui/SearchBar';
import Colors from '@/constants/Colors';
import { usePosts } from '@/context/PostsContext';
import { categories, filters } from '@/data/mockPosts';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, RefreshControl, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const router = useRouter();
  const { posts } = usePosts();
  const [refreshing, setRefreshing] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState(filters[0]);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const handlePostPress = (id: string) => {
    router.push(`/post/${id}`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>Home</Text>
          <View style={styles.headerLogoContainer}>
            <Image source={require('@/assets/images/logo.png')} style={{ width: 120, height: 30 }} resizeMode="contain" />
          </View>
          <View style={styles.profileIcon} />
        </View>
        <View style={styles.searchContainer}>
          <SearchBar />
        </View>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} />
        }
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterList}
        >
          {filters.map((filter) => (
            <CategoryChip
              key={filter}
              label={filter}
              isSelected={selectedFilter === filter}
              onPress={() => setSelectedFilter(filter)}
            />
          ))}
        </ScrollView>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top Categories</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryList}>
            {categories.slice(0, 4).map((cat) => (
              <View key={cat} style={styles.categoryBadge}>
                <Text style={styles.categoryBadgeText}>{cat}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>AI-Generated Videos</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cardList}>
            {posts.map((post) => (
              <PostCard key={post.id} post={post} onPress={() => handlePostPress(post.id)} />
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Funny Clips</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cardList}>
            {posts.filter(p => p.category === 'Comedy' || p.platform === 'tiktok').map((post) => (
              <PostCard key={`funny-${post.id}`} post={post} onPress={() => handlePostPress(post.id)} />
            ))}
          </ScrollView>
        </View>

        <View style={{ height: 100 }} />

      </ScrollView>
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/add')}
        activeOpacity={0.8}
      >
        <LinearGradient colors={Colors.gradient.primary as [string, string]} style={styles.fabGradient}>
          <Ionicons name="add" size={32} color="#fff" />
        </LinearGradient>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: Colors.background,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    height: 40,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    width: 60, // Fixed width to balance
  },
  headerLogoContainer: {
    flex: 1,
    alignItems: 'center',
  },
  profileIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.surface,
  },
  searchContainer: {

  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  contentContainer: {
    paddingBottom: 20,
  },
  filterList: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginLeft: 20,
    marginBottom: 12,
  },
  categoryList: {
    paddingHorizontal: 20,
  },
  categoryBadge: {
    backgroundColor: Colors.surfaceLight,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    marginRight: 8,
  },
  categoryBadgeText: {
    color: Colors.textSecondary,
    fontSize: 14,
  },
  cardList: {
    paddingHorizontal: 20,
  },
  fab: {
    position: 'absolute',
    bottom: 90, // Adjusted for tab bar height + margin
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  fabGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
