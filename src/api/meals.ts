const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export interface MealResponse {
  meals: any[] | null;
}

export const searchMealByName = async (name: string): Promise<any[]> => {
  try {
    const response = await fetch(`${BASE_URL}/search.php?s=${name}`);
    const data: MealResponse = await response.json();
    return data.meals || [];
  } catch (error) {
    console.error('Error fetching meals:', error);
    throw error;
  }
};

export const getMealDetail = async (id: string): Promise<any> => {
  try {
    const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
    const data: MealResponse = await response.json();
    return data.meals?.[0] || null;
  } catch (error) {
    console.error('Error fetching meal detail:', error);
    throw error;
  }
};

export const getRandomMeal = async (): Promise<any> => {
  try {
    const response = await fetch(`${BASE_URL}/random.php`);
    const data: MealResponse = await response.json();
    return data.meals?.[0] || null;
  } catch (error) {
    console.error('Error fetching random meal:', error);
    throw error;
  }
};

export const getCategories = async (): Promise<any[]> => {
  try {
    const response = await fetch(`${BASE_URL}/categories.php`);
    const data = await response.json();
    return data.categories || [];
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};
