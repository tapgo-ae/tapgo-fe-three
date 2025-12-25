import { ItemCustomizations, CustomizationGroup } from '@/types/customization';

export const sizeGroup: CustomizationGroup = {
  id: 1,
  name: 'Size',
  type: 'radio',
  required: true,
  description: 'Choose your size',
  options: [
    { id: 101, name: 'Small', priceModifier: -2, isDefault: false },
    { id: 102, name: 'Medium', priceModifier: 0, isDefault: true },
    { id: 103, name: 'Large', priceModifier: 3, isDefault: false },
    { id: 104, name: 'Extra Large', priceModifier: 5, isDefault: false },
  ],
};

export const burgerAddonsGroup: CustomizationGroup = {
  id: 2,
  name: 'Add-ons',
  type: 'checkbox',
  required: false,
  maxSelections: 5,
  description: 'Customize your burger (optional)',
  options: [
    { id: 201, name: 'Extra Cheese', priceModifier: 2 },
    { id: 202, name: 'Bacon', priceModifier: 3 },
    { id: 203, name: 'Avocado', priceModifier: 2.5 },
    { id: 204, name: 'Fried Egg', priceModifier: 2 },
    { id: 205, name: 'Jalapeños', priceModifier: 1 },
    { id: 206, name: 'Mushrooms', priceModifier: 2 },
    { id: 207, name: 'Grilled Onions', priceModifier: 1.5 },
  ],
};

export const pizzaAddonsGroup: CustomizationGroup = {
  id: 3,
  name: 'Extra Toppings',
  type: 'checkbox',
  required: false,
  maxSelections: 6,
  description: 'Add extra toppings',
  options: [
    { id: 301, name: 'Extra Mozzarella', priceModifier: 2.5 },
    { id: 302, name: 'Pepperoni', priceModifier: 3 },
    { id: 303, name: 'Italian Sausage', priceModifier: 3 },
    { id: 304, name: 'Mushrooms', priceModifier: 2 },
    { id: 305, name: 'Bell Peppers', priceModifier: 2 },
    { id: 306, name: 'Black Olives', priceModifier: 2 },
    { id: 307, name: 'Fresh Basil', priceModifier: 1.5 },
    { id: 308, name: 'Pineapple', priceModifier: 2 },
  ],
};

export const removeIngredientsGroup: CustomizationGroup = {
  id: 4,
  name: 'Remove Ingredients',
  type: 'checkbox',
  required: false,
  description: 'Select ingredients to remove (no charge)',
  options: [
    { id: 401, name: 'No Onions', priceModifier: 0 },
    { id: 402, name: 'No Pickles', priceModifier: 0 },
    { id: 403, name: 'No Tomatoes', priceModifier: 0 },
    { id: 404, name: 'No Lettuce', priceModifier: 0 },
    { id: 405, name: 'No Mayo', priceModifier: 0 },
    { id: 406, name: 'No Mustard', priceModifier: 0 },
    { id: 407, name: 'No Ketchup', priceModifier: 0 },
  ],
};

export const cookingPreferenceGroup: CustomizationGroup = {
  id: 5,
  name: 'Cooking Preference',
  type: 'radio',
  required: false,
  description: 'How would you like it cooked?',
  options: [
    { id: 501, name: 'Rare', priceModifier: 0 },
    { id: 502, name: 'Medium Rare', priceModifier: 0 },
    { id: 503, name: 'Medium', priceModifier: 0, isDefault: true },
    { id: 504, name: 'Medium Well', priceModifier: 0 },
    { id: 505, name: 'Well Done', priceModifier: 0 },
  ],
};

export const spiceLevelGroup: CustomizationGroup = {
  id: 6,
  name: 'Spice Level',
  type: 'radio',
  required: false,
  description: 'Choose your spice level',
  options: [
    { id: 601, name: 'Mild', priceModifier: 0, isDefault: true },
    { id: 602, name: 'Medium', priceModifier: 0 },
    { id: 603, name: 'Hot', priceModifier: 0 },
    { id: 604, name: 'Extra Hot', priceModifier: 0 },
  ],
};

export const drinkSizeGroup: CustomizationGroup = {
  id: 7,
  name: 'Size',
  type: 'radio',
  required: true,
  description: 'Choose your drink size',
  options: [
    { id: 701, name: 'Small (12 oz)', priceModifier: -1.5, isDefault: false },
    { id: 702, name: 'Medium (16 oz)', priceModifier: 0, isDefault: true },
    { id: 703, name: 'Large (20 oz)', priceModifier: 1.5, isDefault: false },
    { id: 704, name: 'Extra Large (32 oz)', priceModifier: 2.5, isDefault: false },
  ],
};

export const drinkAddonsGroup: CustomizationGroup = {
  id: 8,
  name: 'Add-ons',
  type: 'checkbox',
  required: false,
  maxSelections: 4,
  description: 'Customize your drink',
  options: [
    { id: 801, name: 'Extra Ice', priceModifier: 0 },
    { id: 802, name: 'No Ice', priceModifier: 0 },
    { id: 803, name: 'Extra Syrup', priceModifier: 0.5 },
    { id: 804, name: 'Whipped Cream', priceModifier: 1 },
    { id: 805, name: 'Caramel Drizzle', priceModifier: 1 },
  ],
};

export const pizzaCrustGroup: CustomizationGroup = {
  id: 9,
  name: 'Crust Type',
  type: 'radio',
  required: true,
  description: 'Select your crust',
  options: [
    { id: 901, name: 'Regular', priceModifier: 0, isDefault: true },
    { id: 902, name: 'Thin & Crispy', priceModifier: 0 },
    { id: 903, name: 'Thick Crust', priceModifier: 2 },
    { id: 904, name: 'Stuffed Crust', priceModifier: 4 },
  ],
};

export const sauceGroup: CustomizationGroup = {
  id: 10,
  name: 'Sauce',
  type: 'radio',
  required: false,
  description: 'Choose your sauce',
  options: [
    { id: 1001, name: 'Regular Sauce', priceModifier: 0, isDefault: true },
    { id: 1002, name: 'Extra Sauce', priceModifier: 1 },
    { id: 1003, name: 'Light Sauce', priceModifier: 0 },
    { id: 1004, name: 'BBQ Sauce', priceModifier: 1.5 },
    { id: 1005, name: 'Ranch Dressing', priceModifier: 1.5 },
  ],
};

export const burgerCustomizations = (itemId: number): ItemCustomizations => ({
  itemId,
  groups: [
    sizeGroup,
    burgerAddonsGroup,
    removeIngredientsGroup,
    cookingPreferenceGroup,
    spiceLevelGroup,
  ],
});

export const pizzaCustomizations = (itemId: number): ItemCustomizations => ({
  itemId,
  groups: [
    sizeGroup,
    pizzaCrustGroup,
    sauceGroup,
    pizzaAddonsGroup,
    spiceLevelGroup,
  ],
});

export const drinkCustomizations = (itemId: number): ItemCustomizations => ({
  itemId,
  groups: [drinkSizeGroup, drinkAddonsGroup],
});

export const sandwichCustomizations = (itemId: number): ItemCustomizations => ({
  itemId,
  groups: [
    sizeGroup,
    burgerAddonsGroup, 
    removeIngredientsGroup,
    spiceLevelGroup,
  ],
});

export const getCustomizationsByType = (
  itemId: number,
  itemType: 'burger' | 'pizza' | 'drink' | 'sandwich' | 'default'
): ItemCustomizations => {
  switch (itemType) {
    case 'burger':
      return burgerCustomizations(itemId);
    case 'pizza':
      return pizzaCustomizations(itemId);
    case 'drink':
      return drinkCustomizations(itemId);
    case 'sandwich':
      return sandwichCustomizations(itemId);
    default:
      
      return {
        itemId,
        groups: [sizeGroup, spiceLevelGroup],
      };
  }
};

export const ITEM_CUSTOMIZATION_MAP: Record<number, 'burger' | 'pizza' | 'drink' | 'sandwich' | 'default'> = {
  
  641: 'sandwich', 
  642: 'burger',   
  643: 'pizza',    
  644: 'burger',   
  645: 'drink',    

  1: 'burger',
  2: 'burger',
  3: 'pizza',
  4: 'pizza',
  5: 'drink',
  6: 'sandwich',
};

export const hasCustomizations = (itemId: number): boolean => {
  return itemId in ITEM_CUSTOMIZATION_MAP;
};

export const getItemCustomizations = (itemId: number): ItemCustomizations | null => {
  const itemType = ITEM_CUSTOMIZATION_MAP[itemId];
  if (!itemType) return null;
  return getCustomizationsByType(itemId, itemType);
};
