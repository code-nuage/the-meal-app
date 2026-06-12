import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { getMealDetail } from '../api/meals';
import { FavoriteButton } from '../components/FavoriteButton';
import { HomeStackParamList } from '../navigation/HomeStack';
import { addFavorite, removeFavorite } from '../reducers/favorites';
import { setCurrentRecipe } from '../reducers/recipes';
import { RootState } from '../store';

type DetailScreenProps = NativeStackScreenProps<HomeStackParamList, 'Detail'>;

export default function DetailScreen({ route }: DetailScreenProps) {
  const { mealId } = route.params;
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const currentRecipe = useSelector(
    (state: RootState) => state.recipes.currentRecipe
  );
  const favorites = useSelector((state: RootState) => state.favorites);
  const isFavorite =
    currentRecipe &&
    favorites.some((fav) => fav.idMeal === currentRecipe.idMeal);

  useEffect(() => {
    loadMealDetail();
  }, [mealId]);

  const loadMealDetail = async () => {
    try {
      setLoading(true);
      setError(null);
      const meal = await getMealDetail(mealId);
      if (meal) {
        dispatch(setCurrentRecipe(meal));
      } else {
        setError('Recette non trouvée');
      }
    } catch (err) {
      setError('Erreur lors du chargement de la recette');
    } finally {
      setLoading(false);
    }
  };

  const handleFavoriteToggle = () => {
    if (currentRecipe) {
      if (isFavorite) {
        dispatch(removeFavorite(currentRecipe.idMeal));
      } else {
        dispatch(addFavorite(currentRecipe));
      }
    }
  };

  const handlePlayVideo = () => {
    if (currentRecipe?.strYoutube) {
      Linking.openURL(currentRecipe.strYoutube);
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#ff6b35" />
      </View>
    );
  }

  if (error || !currentRecipe) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error || 'Erreur'}</Text>
      </View>
    );
  }

  const ingredients: string[] = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = currentRecipe[`strIngredient${i}`];
    const measure = currentRecipe[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push(`${measure || ''} ${ingredient}`.trim());
    }
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: currentRecipe.strMealThumb }}
          style={styles.image}
        />
      </View>

      <View style={styles.content}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={styles.title}>{currentRecipe.strMeal}</Text>
          <FavoriteButton
            isFavorite={!!isFavorite}
            onPress={handleFavoriteToggle}
            size={32}
          />
        </View>

        <View style={styles.metaContainer}>
          {currentRecipe.strCategory && (
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Catégorie</Text>
              <Text style={styles.metaValue}>{currentRecipe.strCategory}</Text>
            </View>
          )}
          {currentRecipe.strArea && (
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Région</Text>
              <Text style={styles.metaValue}>{currentRecipe.strArea}</Text>
            </View>
          )}
        </View>

        {ingredients.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Ingrédients</Text>
            {ingredients.map((ingredient, index) => (
              <Text key={index} style={styles.ingredient}>
                • {ingredient}
              </Text>
            ))}
          </View>
        )}

        {currentRecipe.strInstructions && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Instructions</Text>
            <Text style={styles.instructions}>
              {currentRecipe.strInstructions}
            </Text>
          </View>
        )}

        {currentRecipe.strYoutube && (
          <View style={styles.buttonContainer}>
            <Text
              style={styles.videoLink}
              onPress={handlePlayVideo}
            >
              Voir la vidéo
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: 300,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  favoriteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 50,
    padding: 8,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  metaContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  metaItem: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginRight: 8,
  },
  metaLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  metaValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  ingredient: {
    fontSize: 14,
    color: '#555',
    marginBottom: 6,
    lineHeight: 20,
  },
  instructions: {
    fontSize: 14,
    color: '#555',
    lineHeight: 22,
  },
  buttonContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  videoLink: {
    color: '#17a1cf',
    fontSize: 16,
    fontWeight: '600',
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: '#fff',
    borderRadius: 8,
    overflow: 'hidden',
  },
  errorText: {
    fontSize: 16,
    color: '#17a1cf',
  },
});
