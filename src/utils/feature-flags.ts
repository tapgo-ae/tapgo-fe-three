import featureFlags from '@/config/feature-flags.json';

export interface FeatureFlags {
  showMaxFooter: boolean;
  showMiniFooter: boolean;
  showOrderHistory: boolean;

  menu: {
    showRating: boolean;
    showETA: boolean;
    showDineInLabel: boolean;
    showAvailabilityHours: boolean;
    enableBranchRestaurantLinks: boolean;
    showOrderType: boolean;
    showBranchAndMenuNames: boolean;
  };

  global: {
    enableLanguageSwitch: boolean;
    enableOutOfServiceHoursBlocking: boolean;
  };

  checkout: {
    showOrderTypeSelection: boolean;
  };
}

export function getFeatureFlags(): FeatureFlags {
  return featureFlags as FeatureFlags;
}

export function isFeatureEnabled(flag: string): boolean {
  const flags = getFeatureFlags();

  if (flag.includes('.')) {
    const parts = flag.split('.');
    let value: any = flags;
    for (const part of parts) {
      value = value?.[part];
      if (value === undefined) return false;
    }
    return Boolean(value);
  }

  const topLevelValue = flags[flag as keyof FeatureFlags];
  if (typeof topLevelValue === 'boolean') {
    return topLevelValue;
  }

  return false;
}

