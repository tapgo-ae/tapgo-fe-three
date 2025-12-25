

export interface ItemLabelData {
  labels: string[];
  calories?: number;
}

const mockItemLabels: Record<number, ItemLabelData> = {
  
  641: {
    labels: ['veg', 'bestseller'],
    calories: 450,
  },
  642: {
    labels: ['spicy', 'new'],
    calories: 520,
  },
  643: {
    labels: ['vegan', 'gluten-free'],
    calories: 380,
  },
  644: {
    labels: ['bestseller'],
    calories: 650,
  },
  645: {
    labels: ['spicy', 'bestseller'],
    calories: 580,
  },
  646: {
    labels: ['veg'],
    calories: 420,
  },
  647: {
    labels: ['new', 'spicy'],
    calories: 490,
  },
  648: {
    labels: ['vegan'],
    calories: 360,
  },
  649: {
    labels: ['gluten-free', 'bestseller'],
    calories: 510,
  },
  650: {
    labels: ['veg', 'spicy'],
    calories: 470,
  },
  651: {
    labels: ['new'],
    calories: 390,
  },
  652: {
    labels: ['vegan', 'bestseller'],
    calories: 330,
  },
  653: {
    labels: ['spicy'],
    calories: 680,
  },
  654: {
    labels: ['veg', 'gluten-free'],
    calories: 290,
  },
  655: {
    labels: ['bestseller', 'new'],
    calories: 720,
  },
  656: {
    labels: ['vegan', 'spicy'],
    calories: 440,
  },
  657: {
    labels: ['gluten-free'],
    calories: 370,
  },
  658: {
    labels: ['veg', 'bestseller'],
    calories: 550,
  },
  659: {
    labels: ['new', 'vegan'],
    calories: 310,
  },
  660: {
    labels: ['spicy', 'gluten-free'],
    calories: 590,
  },
  661: {
    labels: ['bestseller'],
    calories: 620,
  },
  662: {
    labels: ['veg', 'new'],
    calories: 340,
  },
  663: {
    labels: ['spicy', 'bestseller'],
    calories: 710,
  },
  664: {
    labels: ['vegan'],
    calories: 280,
  },
  665: {
    labels: ['gluten-free', 'veg'],
    calories: 410,
  },
  666: {
    labels: ['new', 'bestseller'],
    calories: 780,
  },
  667: {
    labels: ['spicy'],
    calories: 660,
  },
  668: {
    labels: ['vegan', 'gluten-free'],
    calories: 320,
  },
  669: {
    labels: ['veg'],
    calories: 480,
  },
  670: {
    labels: ['bestseller', 'spicy'],
    calories: 690,
  },
  671: {
    labels: ['new'],
    calories: 530,
  },
  672: {
    labels: ['vegan', 'new'],
    calories: 350,
  },
  673: {
    labels: ['gluten-free'],
    calories: 420,
  },
  674: {
    labels: ['veg', 'bestseller'],
    calories: 510,
  },
  675: {
    labels: ['spicy', 'new'],
    calories: 640,
  },
  676: {
    labels: ['bestseller'],
    calories: 750,
  },
  677: {
    labels: ['vegan', 'spicy'],
    calories: 390,
  },
  678: {
    labels: ['veg', 'gluten-free'],
    calories: 430,
  },
  679: {
    labels: ['new', 'spicy'],
    calories: 570,
  },
  680: {
    labels: ['bestseller', 'veg'],
    calories: 610,
  },
  681: {
    labels: ['vegan'],
    calories: 310,
  },
  682: {
    labels: ['gluten-free', 'bestseller'],
    calories: 490,
  },
  683: {
    labels: ['spicy', 'veg'],
    calories: 540,
  },
  684: {
    labels: ['new'],
    calories: 460,
  },
  685: {
    labels: ['bestseller'],
    calories: 820,
  },
  686: {
    labels: ['vegan', 'gluten-free'],
    calories: 300,
  },
  687: {
    labels: ['veg', 'new'],
    calories: 520,
  },
  688: {
    labels: ['spicy', 'bestseller'],
    calories: 670,
  },
  689: {
    labels: ['gluten-free'],
    calories: 400,
  },
  690: {
    labels: ['veg'],
    calories: 500,
  },
  691: {
    labels: ['bestseller', 'new'],
    calories: 730,
  },
  692: {
    labels: ['vegan', 'spicy'],
    calories: 370,
  },
  693: {
    labels: ['gluten-free', 'veg'],
    calories: 440,
  },
  694: {
    labels: ['spicy'],
    calories: 600,
  },
  695: {
    labels: ['bestseller'],
    calories: 680,
  },
  696: {
    labels: ['vegan', 'new'],
    calories: 330,
  },
  697: {
    labels: ['veg', 'gluten-free'],
    calories: 470,
  },
  698: {
    labels: ['spicy', 'new'],
    calories: 550,
  },
  699: {
    labels: ['bestseller', 'veg'],
    calories: 590,
  },
  700: {
    labels: ['vegan'],
    calories: 290,
  },
};

export function getItemLabels(itemId: number): ItemLabelData | undefined {
  return mockItemLabels[itemId];
}

export function hasItemLabels(itemId: number): boolean {
  return mockItemLabels[itemId] !== undefined;
}

export const labelConfig: Record<string, { emoji: string; text: string; bgColor: string; textColor: string }> = {
  'gluten-free': {
    emoji: '🌾',
    text: 'Gluten Free',
    bgColor: 'bg-amber-100',
    textColor: 'text-amber-700',
  },
  spicy: {
    emoji: '🌶️',
    text: 'Spicy',
    bgColor: 'bg-red-100',
    textColor: 'text-red-700',
  },
  bestseller: {
    emoji: '⭐',
    text: 'Bestseller',
    bgColor: 'bg-yellow-100',
    textColor: 'text-yellow-700',
  },
  new: {
    emoji: '✨',
    text: 'New',
    bgColor: 'bg-blue-100',
    textColor: 'text-blue-700',
  },
};
