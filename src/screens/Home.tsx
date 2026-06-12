import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { searchMealByName } from '../api/meals';
import { RecipeCard } from '../components/RecipeCard';
import { HomeStackParamList } from '../navigation/HomeStack';
import {
  clearError,
  setError,
  setLoading,
  setRecipes,
} from '../reducers/recipes';
import { RootState } from '../store';

type HomeScreenNavigationProp = NativeStackNavigationProp<HomeStackParamList, 'HomeScreen'>;

export default function HomeScreen() {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector(
    (state: RootState) => state.recipes
  );
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = useCallback(async (query: string) => {
    if (!query.trim()) {
      dispatch(setRecipes([]));
      return;
    }

    dispatch(setLoading(true));
    dispatch(clearError());

    try {
      const results = await searchMealByName(query);
      dispatch(setRecipes(results));
    } catch (err) {
      dispatch(setError('Erreur lors de la recherche'));
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch]);

  useFocusEffect(
    useCallback(() => {
      // Reset on focus if needed
      return () => {};
    }, [])
  );

  const handleRecipePress = (mealId: string) => {
    navigation.navigate('Detail', { mealId });
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Chercher une recette..."
          value={searchQuery}
          onChangeText={(text) => {
            setSearchQuery(text);
            handleSearch(text);
          }}
          placeholderTextColor="#bbb"
        />
      </View>

      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#ff6b35" />
        </View>
      ) : items.length === 0 && searchQuery.trim() ? (
        <View style={styles.centerContainer}>
          <Text style={styles.emptyText}>Aucune recette trouvée</Text>
        </View>
      ) : items.length === 0 ? (
        <View style={styles.centerContainer}>
          <Ionicons name="search" size={48} color="#ddd" />
          <Text style={styles.emptyText}>Cherchez une recette</Text>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.idMeal}
          renderItem={({ item }) => (
            <RecipeCard
              meal={item}
              onPress={() => handleRecipePress(item.idMeal)}
            />
          )}
          contentContainerStyle={styles.listContent}
          scrollEnabled
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 12,
    paddingTop: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 25,
    paddingHorizontal: 12,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    marginTop: 12,
  },
  errorContainer: {
    backgroundColor: '#ffebee',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  errorText: {
    color: '#17a1cf',
    fontSize: 14,
  },
  listContent: {
    paddingBottom: 20,
  },
});
