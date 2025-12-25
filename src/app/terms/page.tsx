'use client';

import { useEffect } from 'react';
import { Box, Container, Heading, Text, VStack, Link } from '@chakra-ui/react';

export default function TermsPage() {
  
  useEffect(() => {
    document.title = 'Terms & Conditions - TapGo';
  }, []);
  const sections = [
    {
      title: '1. Acceptance of Terms',
      content: `By accessing and using TapGo's services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to these Terms and Conditions, please do not use our services.`,
    },
    {
      title: '2. Use of Service',
      points: [
        'You must be at least 18 years old to use our services',
        'You are responsible for maintaining the confidentiality of your account',
        'You agree to provide accurate, current, and complete information during registration',
        'You agree not to use the service for any illegal or unauthorized purpose',
        'You must not transmit any worms, viruses, or any code of a destructive nature',
      ],
    },
    {
      title: '3. Orders and Payments',
      points: [
        'All orders are subject to acceptance and availability',
        'Prices are subject to change without notice',
        'Payment must be made at the time of order placement',
        'We accept various payment methods including credit/debit cards and digital wallets',
        'You are responsible for paying all charges associated with your orders',
      ],
    },
    {
      title: '4. Delivery',
      points: [
        'Delivery times are estimates and not guaranteed',
        'You must provide accurate delivery information',
        'Risk of loss passes to you upon delivery',
        'Delivery fees may apply based on distance and order value',
        'We reserve the right to cancel orders if delivery is not feasible',
      ],
    },
    {
      title: '5. Cancellation and Refunds',
      points: [
        'Orders can be cancelled within a limited time after placement',
        'Refunds are processed according to our refund policy',
        'Restaurant-prepared orders may not be eligible for cancellation',
        'Refunds typically take 5-7 business days to process',
        'We reserve the right to refuse refunds for policy violations',
      ],
    },
    {
      title: '6. User Conduct',
      points: [
        'You agree to use the service in a respectful and lawful manner',
        'Harassment of delivery personnel or restaurant staff is prohibited',
        'You may not abuse, harass, threaten, or intimidate TapGo employees',
        'False claims or fraudulent activity may result in account suspension',
        'You must comply with all applicable laws when using our services',
      ],
    },
    {
      title: '7. Intellectual Property',
      content: `All content on TapGo, including text, graphics, logos, images, and software, is the property of TapGo or its content suppliers and is protected by international copyright laws. You may not reproduce, distribute, or create derivative works without our express written permission.`,
    },
    {
      title: '8. Limitation of Liability',
      content: `TapGo shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the service. Our total liability shall not exceed the amount paid by you for the specific order giving rise to the claim.`,
    },
    {
      title: '9. Restaurant Partners',
      content: `TapGo acts as an intermediary between customers and restaurant partners. While we strive to ensure quality, we are not responsible for food preparation, quality, or any issues arising from restaurant operations. Complaints about food quality should be directed to the restaurant or our customer service team.`,
    },
    {
      title: '10. Data Privacy',
      content: `Your use of TapGo is also governed by our Privacy Policy. We collect and use your personal information as described in our Privacy Policy. By using our services, you consent to such collection and use.`,
    },
    {
      title: '11. Modifications to Terms',
      content: `We reserve the right to modify these Terms and Conditions at any time. Changes will be effective immediately upon posting to the website. Your continued use of the service after changes are posted constitutes your acceptance of the modified terms.`,
    },
    {
      title: '12. Governing Law',
      content: `These Terms and Conditions shall be governed by and construed in accordance with the laws of the Sultanate of Oman, without regard to its conflict of law provisions.`,
    },
    {
      title: '13. Dispute Resolution',
      content: `Any disputes arising from these terms or your use of TapGo services shall first be attempted to be resolved through good-faith negotiations. If negotiations fail, disputes shall be resolved through arbitration in accordance with Omani law.`,
    },
    {
      title: '14. Contact Information',
      content: `If you have any questions about these Terms and Conditions, please contact us at legal@tapgo.om or through our Contact Us page.`,
    },
  ];

  return (
    <Box bg="white" minH="100vh">
      {}
      <Box bg="gradient-to-br from-orange-500 to-red-600" color="white" py={20}>
        <Container maxW="7xl">
          <VStack gap={4} textAlign="center">
            <Heading size="3xl" fontWeight="bold">
              Terms & Conditions
            </Heading>
            <Text fontSize="lg" color="whiteAlpha.900">
              Last Updated: January 1, 2025
            </Text>
          </VStack>
        </Container>
      </Box>

      {}
      <Container maxW="5xl" py={20}>
        <VStack gap={8} align="stretch">
          <Text fontSize="lg" color="gray.600" lineHeight="tall">
            Welcome to TapGo. These Terms and Conditions outline the rules and regulations for the use of TapGo's
            food delivery services. By using our platform, you agree to comply with and be bound by the following
            terms and conditions.
          </Text>

          {sections.map((section, index) => (
            <Box key={index} bg="white" p={6} borderRadius="lg" border="1px" borderColor="gray.200">
              <Heading size="md" color="gray.800" mb={4}>
                {section.title}
              </Heading>
              {section.content && (
                <Text color="gray.600" lineHeight="tall">
                  {section.content}
                </Text>
              )}
              {section.points && (
                <Box
                  as="ul"
                  pl={4}
                  display="grid"
                  rowGap={3}
                  color="gray.600"
                  lineHeight="tall"
                  listStyleType="disc"
                >
                  {section.points.map((point, idx) => (
                    <Box as="li" key={idx}>{point}</Box>
                  ))}
                </Box>
              )}
            </Box>
          ))}

          {/* Agreement Notice */}
          <Box bg="orange.50" p={8} borderRadius="xl" border="2px" borderColor="orange.200" mt={8}>
            <VStack gap={4} align="start">
              <Heading size="md" color="orange.700">
                By Using TapGo, You Agree To:
              </Heading>
              <Box
                as="ul"
                display="grid"
                rowGap={2}
                color="gray.700"
                lineHeight="tall"
                listStyleType="disc"
                pl={4}
              >
                <Box as="li">Accept all terms and conditions outlined above</Box>
                <Box as="li">Comply with all applicable laws and regulations</Box>
                <Box as="li">Use the service responsibly and respectfully</Box>
                <Box as="li">Receive updates about changes to these terms</Box>
              </Box>
            </VStack>
          </Box>

          {/* Contact Box */}
          <Box bg="gray.50" p={8} borderRadius="xl" textAlign="center">
            <Heading size="md" color="gray.800" mb={4}>
              Questions About Our Terms?
            </Heading>
            <Text color="gray.600" mb={6}>
              If you have any questions or concerns about these Terms and Conditions, please don't hesitate to
              contact us.
            </Text>
            <Link
              href="/contact"
              display="inline-flex"
              bg="orange.500"
              color="white"
              px={8}
              py={3}
              borderRadius="lg"
              fontWeight="semibold"
              _hover={{ bg: 'orange.600', transform: 'translateY(-2px)' }}
              transition="all 0.3s"
              alignItems="center"
              justifyContent="center"
            >
              Contact Us
            </Link>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
}
