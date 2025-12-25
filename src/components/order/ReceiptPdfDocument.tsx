
import React from 'react';
import { Document, Page, Text, View, StyleSheet, Image, Link } from '@react-pdf/renderer';

interface ItemCustomization {
  groupName: string;
  optionName: string;
  priceModifier: number;
}

interface ReceiptPdfProps {
  receiptDetails: {
    restaurantName: string;
    restaurantAddress?: string;
    restaurantPhone?: string;
    restaurantLogo?: string;
    orderNumber: string;
    customerName: string;
    customerMobile: string;
    carPlateNumber?: string;
    specialRequest?: string;
    items: Array<{
      itemName: string;
      quantity: number;
      price: number;
      totalPrice: number;
      customizations?: ItemCustomization[];
      specialInstructions?: string;
    }>;
    subtotal: string;
    tax?: string;
    platformCharges?: string;
    tip?: string;
    total: string;
    date: string;
    paymentStatus: string;
    paymentMethod: string;
  };
}

const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#F3F4F6', 
    paddingHorizontal: 40,
    paddingVertical: 20,
    minHeight: '100vh',
  },
  container: {
    backgroundColor: '#ffffff', 
    borderRadius: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    padding: 16,
    minHeight: '100%',
  },
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingBottom: 10,
    borderBottomWidth: 2,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 16,
    color: '#374151', 
    fontWeight: 'bold',
  },
  paidStampImage: {
    width: 60,
    height: 60,
  },
  receiptInfo: {
    marginBottom: 10,
  },
  receiptInfoText: {
    fontSize: 9,
    color: '#6B7280',
    marginBottom: 2,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  footerText: {
    fontSize: 9,
    color: '#6B7280', 
    fontStyle: 'italic',
  },
  footerLink: {
    fontSize: 9,
    color: '#2563EB', 
    fontStyle: 'italic',
    textDecoration: 'none',
  },
  companyContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 0,
  },
  logoContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 8,
  },
  logoImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#DBEAFE', 
  },
  restaurantNameText: {
    color: '#2563EB', 
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 4,
  },
  restaurantDetailsText: {
    color: '#6B7280', 
    fontSize: 8,
    textAlign: 'center',
    marginBottom: 2,
  },
  orderNumberPill: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 9999, 
    fontSize: 10,
    backgroundColor: '#DBEAFE', 
    alignSelf: 'center',
    marginTop: 8,
    marginBottom: 8,
  },
  customerInfoSection: {
    backgroundColor: '#F9FAFB', 
    padding: 10,
    borderRadius: 4,
    marginBottom: 12,
  },
  customerInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  customerInfoLabel: {
    color: '#6B7280', 
    fontSize: 10,
  },
  customerInfoValue: {
    color: '#374151', 
    fontSize: 10,
    fontWeight: 'medium',
  },
  itemsSection: {
    marginBottom: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  itemsSectionTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 6,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
    paddingBottom: 4,
  },
  itemDetailsColumn: {
    flex: 1,
  },
  itemName: {
    fontSize: 10,
    fontWeight: 'medium',
    color: '#111827',
    marginBottom: 2,
  },
  itemQuantity: {
    fontSize: 9,
    color: '#6B7280',
  },
  itemTotalPrice: {
    fontSize: 10,
    fontWeight: 'semibold',
    color: '#111827',
  },
  itemCustomizations: {
    marginTop: 4,
    paddingTop: 4,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  customizationLabel: {
    fontSize: 8,
    color: '#6B7280',
    marginBottom: 2,
  },
  customizationItem: {
    fontSize: 8,
    color: '#374151',
    marginBottom: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  customizationPrice: {
    fontSize: 8,
    color: '#6B7280',
  },
  specialInstructions: {
    marginTop: 4,
    paddingTop: 4,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  specialInstructionsLabel: {
    fontSize: 8,
    color: '#6B7280',
    marginBottom: 2,
  },
  specialInstructionsText: {
    fontSize: 8,
    color: '#374151',
    fontStyle: 'italic',
  },
  orderSpecialRequest: {
    backgroundColor: '#FEF3C7',
    padding: 8,
    borderRadius: 4,
    marginBottom: 12,
  },
  orderSpecialRequestLabel: {
    fontSize: 9,
    color: '#92400E',
    fontWeight: 'bold',
    marginBottom: 2,
  },
  orderSpecialRequestText: {
    fontSize: 9,
    color: '#78350F',
    fontStyle: 'italic',
  },
  amountDetailsContainer: {
    flexDirection: 'column',
    width: '100%',
  },
  amountDetailsBox: {
    backgroundColor: '#F9FAFB', 
    padding: 10,
    borderRadius: 4,
  },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  amountLabel: {
    color: '#4B5563', 
    fontSize: 10,
    fontWeight: 'semibold',
  },
  amountValue: {
    color: '#374151', 
    fontSize: 10,
    fontWeight: 'semibold',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    color: '#2563EB', 
    fontWeight: 'bold',
    fontSize: 11,
    marginTop: 4,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  paymentStatusBadge: {
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 4,
    fontSize: 8,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  paymentStatusPaid: {
    backgroundColor: '#D1FAE5', 
    color: '#065F46', 
  },
  paymentStatusPending: {
    backgroundColor: '#FEF3C7', 
    color: '#92400E', 
  },
});

const ReceiptPdfDocument: React.FC<ReceiptPdfProps> = ({ receiptDetails }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.container}>
        {}
        <View style={styles.headerSection}>
          <Text style={styles.headerTitle}>Order Receipt</Text>
          {}
        </View>

        {}
        <View style={styles.receiptInfo}>
          <Text style={styles.receiptInfoText}>Date: {receiptDetails.date}</Text>
          <Text style={styles.receiptInfoText}>Transaction ID: {receiptDetails.orderNumber}</Text>
        </View>

        {}
        <View style={styles.companyContainer}>
          {}
          {receiptDetails.restaurantLogo && (
            <View style={styles.logoContainer}>
              <Image style={styles.logoImage} src={receiptDetails.restaurantLogo} />
            </View>
          )}

          <Text style={styles.restaurantNameText}>
            {receiptDetails.restaurantName}
          </Text>
          {receiptDetails.restaurantAddress && (
            <Text style={styles.restaurantDetailsText}>{receiptDetails.restaurantAddress}</Text>
          )}
          {receiptDetails.restaurantPhone && (
            <Text style={styles.restaurantDetailsText}>{receiptDetails.restaurantPhone}</Text>
          )}
          <Text style={styles.orderNumberPill}>
            Order #{receiptDetails.orderNumber}
          </Text>
        </View>

        {}
        <View style={styles.customerInfoSection}>
          <View style={styles.customerInfoRow}>
            <Text style={styles.customerInfoLabel}>Name:</Text>
            <Text style={styles.customerInfoValue}>
              {receiptDetails.customerName}
            </Text>
          </View>
          <View style={styles.customerInfoRow}>
            <Text style={styles.customerInfoLabel}>Phone:</Text>
            <Text style={styles.customerInfoValue}>
              {receiptDetails.customerMobile}
            </Text>
          </View>
          {receiptDetails.carPlateNumber && (
            <View style={styles.customerInfoRow}>
              <Text style={styles.customerInfoLabel}>Car Plate:</Text>
              <Text style={styles.customerInfoValue}>
                {receiptDetails.carPlateNumber}
              </Text>
            </View>
          )}
          <View style={styles.customerInfoRow}>
            <Text style={styles.customerInfoLabel}>Payment Method:</Text>
            <Text style={styles.customerInfoValue}>
              {receiptDetails.paymentMethod}
            </Text>
          </View>
        </View>

        {}
        {receiptDetails.specialRequest && (
          <View style={styles.orderSpecialRequest}>
            <Text style={styles.orderSpecialRequestLabel}>Order Special Request:</Text>
            <Text style={styles.orderSpecialRequestText}>&quot;{receiptDetails.specialRequest}&quot;</Text>
          </View>
        )}

        {}
        <View style={styles.itemsSection}>
          <Text style={styles.itemsSectionTitle}>Order Items</Text>
          {receiptDetails.items.map((item, index) => (
            <View key={index} style={styles.itemRow}>
              <View style={styles.itemDetailsColumn}>
                <Text style={styles.itemName}>{item.itemName}</Text>
                <Text style={styles.itemQuantity}>
                  Qty: {item.quantity} × {item.price.toFixed(2)} AED
                </Text>
                {}
                {item.customizations && item.customizations.length > 0 && (
                  <View style={styles.itemCustomizations}>
                    <Text style={styles.customizationLabel}>Customizations:</Text>
                    {item.customizations.map((cust, custIndex) => (
                      <View key={custIndex} style={styles.customizationItem}>
                        <Text>• {cust.groupName}: {cust.optionName}</Text>
                        {cust.priceModifier > 0 && (
                          <Text style={styles.customizationPrice}>+{cust.priceModifier.toFixed(2)} AED</Text>
                        )}
                      </View>
                    ))}
                  </View>
                )}
                {}
                {item.specialInstructions && (
                  <View style={styles.specialInstructions}>
                    <Text style={styles.specialInstructionsLabel}>Special Instructions:</Text>
                    <Text style={styles.specialInstructionsText}>&quot;{item.specialInstructions}&quot;</Text>
                  </View>
                )}
              </View>
              <Text style={styles.itemTotalPrice}>{item.totalPrice.toFixed(2)} AED</Text>
            </View>
          ))}
        </View>

        {}
        <View style={styles.amountDetailsContainer}>
          <View style={styles.amountDetailsBox}>
            <View style={styles.amountRow}>
              <Text style={styles.amountLabel}>Subtotal</Text>
              <Text style={styles.amountValue}>{receiptDetails.subtotal}</Text>
            </View>

            {receiptDetails.tax && (
              <View style={styles.amountRow}>
                <Text style={styles.amountLabel}>VAT (5%)</Text>
                <Text style={styles.amountValue}>{receiptDetails.tax}</Text>
              </View>
            )}

            {receiptDetails.platformCharges && (
              <View style={styles.amountRow}>
                <Text style={styles.amountLabel}>Platform Charges</Text>
                <Text style={styles.amountValue}>{receiptDetails.platformCharges}</Text>
              </View>
            )}

            {receiptDetails.tip && (
              <View style={styles.amountRow}>
                <Text style={styles.amountLabel}>Tip</Text>
                <Text style={styles.amountValue}>{receiptDetails.tip}</Text>
              </View>
            )}

            <View style={styles.totalRow}>
              <Text>Total</Text>
              <Text>{receiptDetails.total}</Text>
            </View>
          </View>

          {}
          <View style={[
            styles.paymentStatusBadge,
            receiptDetails.paymentStatus === 'paid' ? styles.paymentStatusPaid : styles.paymentStatusPending
          ]}>
            <Text>
              Payment Status: {receiptDetails.paymentStatus.toUpperCase()}
            </Text>
          </View>
        </View>

        {}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Powered by </Text>
          <Link src="https://tapgo.menu" style={styles.footerLink}>TapGo</Link>
        </View>
      </View>
    </Page>
  </Document>
);

export default ReceiptPdfDocument;
