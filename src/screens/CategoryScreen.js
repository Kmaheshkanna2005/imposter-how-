import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { categories } from '../data/categories';

export default function CategoryScreen({ navigation }) {
  const [selectedCategories, setSelectedCategories] = useState([1, 2, 3]); // Default: first 3 free categories

  const toggleCategory = (id, isLocked) => {
    if (isLocked) {
      Alert.alert('🔒 Locked Category', 'This category is premium. Unlock it in settings!');
      return;
    }

    if (selectedCategories.includes(id)) {
      // Don't allow deselecting if it's the last one
      if (selectedCategories.length === 1) {
        Alert.alert('Error', 'You must have at least one category selected!');
        return;
      }
      setSelectedCategories(selectedCategories.filter(catId => catId !== id));
    } else {
      setSelectedCategories([...selectedCategories, id]);
    }
  };

  const handleConfirm = () => {
    if (selectedCategories.length === 0) {
      Alert.alert('Error', 'Please select at least one category!');
      return;
    }
    // Pass selected categories back to Home
    navigation.navigate('Home', { selectedCategories });
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.header}>SELECT CATEGORIES</Text>
        <Text style={styles.subheader}>Choose one or more categories for the game.</Text>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{selectedCategories.length} selected</Text>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {categories.map((category) => {
          const isSelected = selectedCategories.includes(category.id);
          return (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryItem,
                isSelected && !category.isLocked && styles.categorySelected,
                category.isLocked && styles.categoryLocked
              ]}
              onPress={() => toggleCategory(category.id, category.isLocked)}
              activeOpacity={0.7}
            >
              <View style={styles.categoryContent}>
                <View style={styles.iconContainer}>
                  <Text style={styles.categoryIcon}>{category.icon}</Text>
                </View>
                <View style={styles.textContainer}>
                  <Text style={[
                    styles.categoryName,
                    isSelected && !category.isLocked && styles.categoryNameSelected
                  ]}>
                    {category.name}
                  </Text>
                  <Text style={styles.wordCount}>{category.words.length} words</Text>
                </View>
              </View>
              {category.isLocked ? (
                <Text style={styles.lockIcon}>🔒</Text>
              ) : isSelected ? (
                <Text style={styles.checkIcon}>✓</Text>
              ) : null}
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <TouchableOpacity 
        style={styles.confirmButton} 
        onPress={handleConfirm}
        activeOpacity={0.8}
      >
        <Text style={styles.confirmText}>✓ CONFIRM SELECTION</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0e17',
    paddingTop: 20,
  },
  headerContainer: {
    padding: 20,
    paddingBottom: 10,
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fffffe',
    marginBottom: 5,
  },
  subheader: {
    fontSize: 14,
    color: '#a7a9be',
    marginBottom: 15,
  },
  countBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#ff8906',
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 20,
  },
  countText: {
    color: '#fffffe',
    fontSize: 12,
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 10,
  },
  categoryItem: {
    backgroundColor: '#1a1a2e',
    borderRadius: 15,
    padding: 18,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#2e2f3e',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categorySelected: {
    backgroundColor: '#ff8906',
    borderColor: '#ff8906',
  },
  categoryLocked: {
    opacity: 0.6,
  },
  categoryContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  categoryIcon: {
    fontSize: 28,
  },
  textContainer: {
    flex: 1,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fffffe',
    marginBottom: 4,
  },
  categoryNameSelected: {
    color: '#fffffe',
  },
  wordCount: {
    fontSize: 12,
    color: '#a7a9be',
  },
  lockIcon: {
    fontSize: 24,
  },
  checkIcon: {
    fontSize: 28,
    color: '#fffffe',
    fontWeight: 'bold',
  },
  confirmButton: {
    backgroundColor: '#ff8906',
    padding: 20,
    margin: 20,
    borderRadius: 30,
    alignItems: 'center',
    shadowColor: '#ff8906',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  confirmText: {
    color: '#fffffe',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
