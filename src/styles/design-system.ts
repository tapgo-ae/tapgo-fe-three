

export const typography = {
  
  fontSize: {
    xs: '0.6875rem',    
    sm: '0.8125rem',    
    base: '0.9375rem',  
    lg: '1.0625rem',    
    xl: '1.1875rem',    
    '2xl': '1.4375rem', 
    '3xl': '1.75rem',   
    '4xl': '2.125rem',  
    '5xl': '2.5rem',    
    '6xl': '3rem',      
  },

  lineHeight: {
    tight: '1.25',
    normal: '1.5',
    relaxed: '1.625',
    loose: '1.75',
  },

  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },

  heading: {
    h1: {
      fontSize: '1.4375rem',  
      fontWeight: '700',      
      lineHeight: '1.25',     
    },
    h2: {
      fontSize: '1.1875rem',  
      fontWeight: '600',      
      lineHeight: '1.5',      
    },
    h3: {
      fontSize: '1.0625rem',  
      fontWeight: '600',      
      lineHeight: '1.5',      
    },
    h4: {
      fontSize: '0.9375rem',  
      fontWeight: '500',      
      lineHeight: '1.5',      
    },
  },

  body: {
    default: {
      fontSize: '0.9375rem',  
      fontWeight: '400',      
      lineHeight: '1.5',      
    },
    small: {
      fontSize: '0.8125rem',  
      fontWeight: '400',      
      lineHeight: '1.25',     
    },
    tiny: {
      fontSize: '0.6875rem',  
      fontWeight: '400',      
      lineHeight: '1',        
    },
  },
} as const;

export const spacing = {
  
  0: '0',
  0.5: '0.125rem',   
  1: '0.25rem',      
  1.5: '0.375rem',   
  2: '0.5rem',       
  2.5: '0.625rem',   
  3: '0.75rem',      
  3.5: '0.875rem',   
  4: '1rem',         
  5: '1.25rem',      
  6: '1.5rem',       
  8: '2rem',         
  10: '2.5rem',      
  12: '3rem',        
  16: '4rem',        
  20: '5rem',        
  24: '6rem',        
} as const;

export const componentSpacing = {
  
  card: {
    sm: spacing[3],     
    md: spacing[4],     
    lg: spacing[6],     
  },

  button: {
    sm: { y: spacing[1.5], x: spacing[3] },    
    md: { y: spacing[2.5], x: spacing[4] },    
    lg: { y: spacing[3], x: spacing[6] },      
  },

  input: {
    sm: { y: spacing[1.5], x: spacing[3] },    
    md: { y: spacing[2.5], x: spacing[4] },    
    lg: { y: spacing[3], x: spacing[4] },      
  },

  section: {
    sm: spacing[8],     
    md: spacing[12],    
    lg: spacing[16],    
  },

  gap: {
    xs: spacing[1],     
    sm: spacing[2],     
    md: spacing[3],     
    lg: spacing[4],     
    xl: spacing[6],     
  },
} as const;

export const colors = {
  
  primary: {
    50: '#faf5ff',
    100: '#f3e8ff',
    200: '#e9d5ff',
    300: '#d8b4fe',
    400: '#c084fc',
    500: '#a855f7',
    600: '#9333ea',   
    700: '#7e22ce',
    800: '#6b21a8',
    900: '#581c87',
  },

  success: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',
    600: '#16a34a',   
    700: '#15803d',
    800: '#166534',
    900: '#14532d',
  },

  error: '#ef4444',
  warning: '#f59e0b',
  info: '#3b82f6',
} as const;

export const borderRadius = {
  none: '0',
  sm: '0.25rem',      
  md: '0.375rem',     
  lg: '0.5rem',       
  xl: '0.625rem',     
  '2xl': '0.75rem',   
  '3xl': '1rem',      
  full: '9999px',     
} as const;

export const shadows = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  md: '0 2px 4px -1px rgb(0 0 0 / 0.1)',
  lg: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
  xl: '0 8px 10px -2px rgb(0 0 0 / 0.1)',
  none: 'none',
} as const;

export const breakpoints = {
  sm: '640px',    
  md: '768px',    
  lg: '1024px',   
  xl: '1280px',   
  '2xl': '1536px', 
} as const;

export const zIndex = {
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
} as const;

export const componentVariants = {
  
  button: {
    primary: {
      bg: colors.primary[600],
      text: '#ffffff',
      hover: colors.primary[700],
    },
    secondary: {
      bg: '#f3f4f6',
      text: '#374151',
      hover: '#e5e7eb',
    },
    outline: {
      bg: 'transparent',
      text: colors.primary[600],
      border: colors.primary[600],
      hover: colors.primary[50],
    },
  },

  badge: {
    success: {
      bg: colors.success[100],
      text: colors.success[800],
    },
    error: {
      bg: '#fee2e2',
      text: '#991b1b',
    },
    warning: {
      bg: '#fef3c7',
      text: '#92400e',
    },
    info: {
      bg: '#dbeafe',
      text: '#1e40af',
    },
  },
} as const;

export const touchTargets = {
  minHeight: '44px',   
  minWidth: '44px',    
  recommended: '48px', 
} as const;

export const transitions = {
  fast: '150ms ease-in-out',
  normal: '200ms ease-in-out',
  slow: '300ms ease-in-out',
} as const;

export const designSystem = {
  typography,
  spacing,
  componentSpacing,
  colors,
  borderRadius,
  shadows,
  breakpoints,
  zIndex,
  componentVariants,
  touchTargets,
  transitions,
} as const;

export default designSystem;
