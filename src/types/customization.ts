

export type CustomizationGroupType = 'radio' | 'checkbox';

export interface CustomizationOption {
  id: number;
  name: string;
  priceModifier: number; 
  isDefault?: boolean; 
}

export interface CustomizationGroup {
  id: number;
  name: string;
  type: CustomizationGroupType;
  options: CustomizationOption[];
  required: boolean; 
  minSelections?: number; 
  maxSelections?: number; 
  description?: string; 
}

export interface ItemCustomizations {
  itemId: number;
  groups: CustomizationGroup[];
}

export interface SelectedOption {
  groupId: number;
  groupName: string;
  optionId: number;
  optionName: string;
  priceModifier: number;
}

export interface CustomerCustomization {
  itemId: number;
  selectedOptions: SelectedOption[];
  specialInstructions?: string;
  totalPriceModifier: number; 
}
