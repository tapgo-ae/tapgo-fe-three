export {};

declare global {
  interface Window {
    myfatoorah: {
      init: (config: MyFatoorahConfig) => void;
      enableCardPaymentButton: () => void;
    };
  }
}

export interface MyFatoorahConfig {
  sessionId: string;
  countryCode: string;
  currencyCode: string;
  amount: number;
  callback: (data: MyFatoorahCallbackData) => void | Promise<void>;
  containerId: string;
  paymentOptions?: ('ApplePay' | 'GooglePay' | 'Card')[];
  
  customerName?: string;
  customerMobile?: string;
  customerEmail?: string;
  userDefinedField?: string;
  settings?: {
    card?: {
      style?: {
        hideNetworkIcons?: boolean;
        input?: {
          color?: string;
          fontSize?: string;
          borderRadius?: string;
          borderColor?: string;
          placeHolder?: {
            holderName?: string;
            cardNumber?: string;
            expiryDate?: string;
            securityCode?: string;
          };
        };
        button?: {
          useCustomButton?: boolean;
          textContent?: string;
          fontSize?: string;
          color?: string;
          backgroundColor?: string;
          borderRadius?: string;
          width?: string;
          height?: string;
          cursor?: string;
        };
        separator?: {
          useCustomSeparator?: boolean;
          textContent?: string;
          fontSize?: string;
          color?: string;
          lineStyle?: string;
        };
      };
    };
    applePay?: {
      style?: {
        frameWidth?: string;
        frameHeight?: string;
        button?: {
          height?: string;
          color?: string;
          borderRadius?: string;
          borderColor?: string;
          borderWidth?: string;
          backgroundColor?: string;
        };
      };
    };
    googlePay?: {
      style?: {
        frameWidth?: string;
        frameHeight?: string;
        button?: {
          height?: string;
          text?: string;
          borderRadius?: string;
          color?: string;
          language?: string;
        };
      };
    };
  };
}

export interface MyFatoorahCallbackData {
  isSuccess: boolean;
  sessionId: string;
  [key: string]: any;
}
