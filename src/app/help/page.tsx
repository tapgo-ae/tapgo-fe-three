'use client';

import { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  SimpleGrid,
  Icon,
  Link,
} from '@chakra-ui/react';
import { FaChevronDown, FaChevronUp, FaQuestionCircle, FaShoppingBag, FaCreditCard, FaTruck } from 'react-icons/fa';

interface FAQ {
  question: string;
  answer: string;
  category: string;
}

export default function HelpPage() {
  
  useEffect(() => {
    document.title = 'Help - TapGo';
  }, []);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQ[] = [
    {
      category: 'Orders',
      question: 'How do I place an order?',
      answer: 'Browse restaurants on our homepage, select your items, customize them if needed, add to cart, and proceed to checkout. Enter your delivery address and payment details to complete your order.',
    },
    {
      category: 'Orders',
      question: 'Can I modify my order after placing it?',
      answer: 'You can modify your order within 2 minutes of placement by contacting customer support. After the restaurant starts preparing your order, modifications may not be possible.',
    },
    {
      category: 'Orders',
      question: 'How do I track my order?',
      answer: 'Once your order is confirmed, you can track it in real-time from the Orders page. You\'ll receive notifications at each stage: confirmed, preparing, out for delivery, and delivered.',
    },
    {
      category: 'Orders',
      question: 'What if my order is delayed?',
      answer: 'Delivery times are estimates. If your order is significantly delayed, please contact our customer support. We\'ll investigate and may offer compensation based on the situation.',
    },
    {
      category: 'Payments',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit/debit cards (Visa, Mastercard, Amex), digital wallets, and cash on delivery. All online payments are processed securely through our payment partner MyFatoorah.',
    },
    {
      category: 'Payments',
      question: 'Is my payment information secure?',
      answer: 'Yes, all payment information is encrypted and processed through PCI-DSS compliant payment gateways. We never store your complete card details on our servers.',
    },
    {
      category: 'Payments',
      question: 'When will I be charged?',
      answer: 'For online payments, you\'re charged immediately when placing the order. For cash on delivery, you pay the delivery partner upon receiving your order.',
    },
    {
      category: 'Payments',
      question: 'Can I get a refund?',
      answer: 'Refunds are processed for cancelled orders (within the allowed timeframe) or in case of issues with your order. Refunds typically take 5-7 business days to appear in your account.',
    },
    {
      category: 'Delivery',
      question: 'What are your delivery areas?',
      answer: 'We currently deliver across major areas in Muscat. Enter your delivery address at checkout to check if we deliver to your location.',
    },
    {
      category: 'Delivery',
      question: 'How much does delivery cost?',
      answer: 'Delivery fees vary based on distance and order value. Some restaurants offer free delivery on orders above a certain amount. The delivery fee is shown before you complete your order.',
    },
    {
      category: 'Delivery',
      question: 'What are your delivery hours?',
      answer: 'Delivery hours vary by restaurant. Most restaurants operate from 8 AM to 11 PM, but some may have different hours. Check the restaurant page for specific timings.',
    },
    {
      category: 'Delivery',
      question: 'Can I schedule a delivery for later?',
      answer: 'Yes, you can schedule orders for a specific time during restaurant operating hours. Select your preferred delivery time during checkout.',
    },
    {
      category: 'Account',
      question: 'How do I create an account?',
      answer: 'Click on "Sign Up" and provide your phone number, name, and email. You\'ll receive a verification code to confirm your account.',
    },
    {
      category: 'Account',
      question: 'I forgot my password. What should I do?',
      answer: 'Click on "Forgot Password" on the login page. Enter your registered phone number or email, and we\'ll send you a reset link.',
    },
    {
      category: 'Account',
      question: 'How do I update my delivery address?',
      answer: 'Go to your Account Settings, navigate to Addresses, and add or edit your saved addresses. You can also enter a new address during checkout.',
    },
    {
      category: 'Account',
      question: 'Can I have multiple delivery addresses?',
      answer: 'Yes, you can save multiple delivery addresses in your account. Select the appropriate address during checkout or add a new one.',
    },
    {
      category: 'General',
      question: 'Do you have a mobile app?',
      answer: 'Yes! Our mobile app is available for iOS and Android. Download it from the App Store or Google Play for a better ordering experience.',
    },
    {
      category: 'General',
      question: 'How do I contact customer support?',
      answer: 'You can reach us via the Contact Us page, email at support@tapgo.om, or call +968 9123 4567. Our support team is available 24/7.',
    },
    {
      category: 'General',
      question: 'Are there any minimum order requirements?',
      answer: 'Minimum order requirements vary by restaurant. The minimum amount (if any) will be displayed on the restaurant page and at checkout.',
    },
    {
      category: 'General',
      question: 'How can I provide feedback about my order?',
      answer: 'After your order is delivered, you can rate and review both the restaurant and delivery experience in your Order History.',
    },
  ];

  const categories = [
    { name: 'Orders', icon: FaShoppingBag, color: 'orange' },
    { name: 'Payments', icon: FaCreditCard, color: 'green' },
    { name: 'Delivery', icon: FaTruck, color: 'blue' },
    { name: 'Account', icon: FaQuestionCircle, color: 'purple' },
  ];

  const faqsByCategory = categories.map((category) => ({
    ...category,
    faqs: faqs.filter((faq) => faq.category === category.name),
  }));

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Box bg="white" minH="100vh">
      {}
      <Box bg="gradient-to-br from-orange-500 to-red-600" color="white" py={20}>
        <Container maxW="7xl">
          <VStack gap={6} textAlign="center">
            <Heading size="3xl" fontWeight="bold">
              Help Center
            </Heading>
            <Text fontSize="xl" maxW="3xl" lineHeight="tall">
              Find answers to common questions about ordering, delivery, payments, and more
            </Text>
          </VStack>
        </Container>
      </Box>

      <Container maxW="6xl" py={20}>
        <VStack gap={16} align="stretch">
          {}
          <SimpleGrid columns={{ base: 2, md: 4 }} gap={6}>
            {categories.map((category) => (
              <Link
                key={category.name}
                href={`#${category.name.toLowerCase()}`}
                bg="white"
                p={6}
                borderRadius="xl"
                border="2px"
                borderColor="gray.200"
                textAlign="center"
                cursor="pointer"
                _hover={{
                  borderColor: `${category.color}.500`,
                  transform: 'translateY(-4px)',
                  shadow: 'lg',
                }}
                transition="all 0.3s"
                display="block"
              >
                <VStack gap={3}>
                  <Box
                    bg={`${category.color}.100`}
                    p={4}
                    borderRadius="full"
                    color={`${category.color}.600`}
                  >
                    <Icon as={category.icon} boxSize={8} />
                  </Box>
                  <Text fontWeight="semibold" fontSize="lg" color="gray.800">
                    {category.name}
                  </Text>
                </VStack>
              </Link>
            ))}
          </SimpleGrid>

          {}
          {faqsByCategory.map((category, categoryIndex) => (
            <VStack key={category.name} gap={6} align="stretch" id={category.name.toLowerCase()}>
              <HStack gap={3}>
                <Icon as={category.icon} boxSize={6} color={`${category.color}.500`} />
                <Heading size="xl" color="gray.800">
                  {category.name}
                </Heading>
              </HStack>

              <VStack gap={4} align="stretch">
                {category.faqs.map((faq, faqIndex) => {
                  const globalIndex = categoryIndex * 100 + faqIndex;
                  const isOpen = openIndex === globalIndex;

                  return (
                    <Box
                      key={globalIndex}
                      bg="white"
                      border="1px"
                      borderColor="gray.200"
                      borderRadius="lg"
                      overflow="hidden"
                      _hover={{ borderColor: `${category.color}.300` }}
                      transition="all 0.3s"
                    >
                      <HStack
                        as="button"
                        w="full"
                        p={6}
                        justify="space-between"
                        onClick={() => toggleFAQ(globalIndex)}
                        _hover={{ bg: 'gray.50' }}
                        transition="all 0.2s"
                      >
                        <Text
                          fontSize="lg"
                          fontWeight="semibold"
                          color="gray.800"
                          textAlign="left"
                        >
                          {faq.question}
                        </Text>
                        <Icon
                          as={isOpen ? FaChevronUp : FaChevronDown}
                          color={`${category.color}.500`}
                          boxSize={5}
                          flexShrink={0}
                        />
                      </HStack>

                      {isOpen && (
                        <Box
                          p={6}
                          pt={0}
                          borderTop="1px"
                          borderColor="gray.100"
                          bg="gray.50"
                        >
                          <Text color="gray.600" lineHeight="tall">
                            {faq.answer}
                          </Text>
                        </Box>
                      )}
                    </Box>
                  );
                })}
              </VStack>
            </VStack>
          ))}

          {}
          <Box
            bg="gradient-to-br from-orange-500 to-red-600"
            borderRadius="2xl"
            p={12}
            textAlign="center"
            color="white"
          >
            <VStack gap={6}>
              <Heading size="xl">Still Need Help?</Heading>
              <Text fontSize="lg" maxW="2xl">
                Can't find what you're looking for? Our customer support team is available 24/7 to assist you.
              </Text>
              <HStack gap={4} flexWrap="wrap" justify="center">
                <Link
                  href="/contact"
                  bg="white"
                  color="orange.600"
                  px={8}
                  py={4}
                  borderRadius="lg"
                  fontWeight="semibold"
                  fontSize="lg"
                  _hover={{ bg: 'gray.100', transform: 'translateY(-2px)' }}
                  transition="all 0.3s"
                  display="inline-flex"
                  alignItems="center"
                  justifyContent="center"
                >
                  Contact Support
                </Link>
                <Link
                  href="tel:+96891234567"
                  bg="transparent"
                  color="white"
                  border="2px solid white"
                  px={8}
                  py={4}
                  borderRadius="lg"
                  fontWeight="semibold"
                  fontSize="lg"
                  _hover={{ bg: 'whiteAlpha.200' }}
                  transition="all 0.3s"
                  display="inline-flex"
                  alignItems="center"
                  justifyContent="center"
                >
                  Call Us
                </Link>
              </HStack>
            </VStack>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
}
