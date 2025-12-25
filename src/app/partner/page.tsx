'use client';

import { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  SimpleGrid,
  Icon,
  Input,
  Button,
  Link,
  HStack,
} from '@chakra-ui/react';
import { FaStore, FaChartLine, FaMobileAlt, FaHeadset, FaUsers, FaMoneyBillWave } from 'react-icons/fa';

export default function PartnerPage() {
  
  useEffect(() => {
    document.title = 'Partner With Us - TapGo';
  }, []);
  const [formData, setFormData] = useState({
    restaurantName: '',
    contactName: '',
    email: '',
    phone: '',
    location: '',
  });
  const [feedback, setFeedback] = useState<{ status: 'success' | 'error'; message: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    setTimeout(() => {
      setFeedback({
        status: 'success',
        message: 'Our partnership team will contact you within 24 hours.',
      });
      setFormData({ restaurantName: '', contactName: '', email: '', phone: '', location: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const benefits = [
    {
      icon: FaUsers,
      title: 'Reach More Customers',
      description: 'Connect with thousands of hungry customers actively looking for great food in your area.',
      color: 'orange',
    },
    {
      icon: FaChartLine,
      title: 'Grow Your Business',
      description: 'Increase your revenue with our large customer base and powerful marketing tools.',
      color: 'green',
    },
    {
      icon: FaMobileAlt,
      title: 'Easy-to-Use Platform',
      description: 'Manage orders, menu, and analytics through our intuitive restaurant dashboard and POS system.',
      color: 'blue',
    },
    {
      icon: FaHeadset,
      title: 'Dedicated Support',
      description: '24/7 customer support and dedicated account manager to help you succeed.',
      color: 'purple',
    },
    {
      icon: FaMoneyBillWave,
      title: 'Competitive Commissions',
      description: 'Fair and transparent pricing with industry-leading commission rates.',
      color: 'teal',
    },
    {
      icon: FaStore,
      title: 'Complete Control',
      description: 'Full control over your menu, pricing, and availability from your dashboard.',
      color: 'red',
    },
  ];

  const stats = [
    { number: '1000+', label: 'Partner Restaurants' },
    { number: '50K+', label: 'Active Customers' },
    { number: '15%', label: 'Average Revenue Increase' },
    { number: '24/7', label: 'Support Available' },
  ];

  const howItWorks = [
    {
      step: '1',
      title: 'Sign Up',
      description: 'Fill out the partnership form with your restaurant details.',
    },
    {
      step: '2',
      title: 'Get Verified',
      description: 'Our team will review your application and contact you within 24 hours.',
    },
    {
      step: '3',
      title: 'Setup Your Menu',
      description: 'Add your menu items, photos, and set your availability through our dashboard.',
    },
    {
      step: '4',
      title: 'Start Receiving Orders',
      description: 'Go live and start receiving orders from thousands of customers!',
    },
  ];

  return (
    <Box bg="white" minH="100vh">
      {}
      <Box bg="gradient-to-br from-orange-500 to-red-600" color="white" py={20}>
        <Container maxW="7xl">
          <VStack gap={6} textAlign="center">
            <Heading size="3xl" fontWeight="bold">
              Partner With TapGo
            </Heading>
            <Text fontSize="xl" maxW="3xl" lineHeight="tall">
              Join hundreds of successful restaurants and grow your business with Oman's leading food delivery platform
            </Text>
          </VStack>
        </Container>
      </Box>

      <Container maxW="7xl" py={20}>
        <VStack gap={20} align="stretch">
          {/* Stats Section */}
          <SimpleGrid columns={{ base: 2, md: 4 }} gap={8}>
            {stats.map((stat) => (
              <VStack key={stat.label} gap={2}>
                <Text fontSize="4xl" fontWeight="bold" color="orange.500">
                  {stat.number}
                </Text>
                <Text fontSize="md" color="gray.600" textAlign="center">
                  {stat.label}
                </Text>
              </VStack>
            ))}
          </SimpleGrid>

          {/* Benefits Section */}
          <VStack gap={8} align="stretch">
            <VStack gap={3} textAlign="center">
              <Heading size="2xl" color="gray.800">
                Why Partner With Us?
              </Heading>
              <Text fontSize="lg" color="gray.600" maxW="3xl">
                We're committed to helping your restaurant succeed with cutting-edge technology and dedicated support
              </Text>
            </VStack>

            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={8}>
              {benefits.map((benefit) => (
                <Box
                  key={benefit.title}
                  bg="white"
                  p={8}
                  borderRadius="xl"
                  border="2px"
                  borderColor="gray.200"
                  _hover={{
                    borderColor: `${benefit.color}.400`,
                    transform: 'translateY(-4px)',
                    shadow: 'lg',
                  }}
                  transition="all 0.3s"
                >
                  <VStack gap={4} align="start">
                    <Box
                      bg={`${benefit.color}.100`}
                      p={4}
                      borderRadius="full"
                      color={`${benefit.color}.600`}
                    >
                      <Icon as={benefit.icon} boxSize={8} />
                    </Box>
                    <Heading size="md" color="gray.800">
                      {benefit.title}
                    </Heading>
                    <Text color="gray.600" lineHeight="tall">
                      {benefit.description}
                    </Text>
                  </VStack>
                </Box>
              ))}
            </SimpleGrid>
          </VStack>

          {}
          <VStack gap={8} align="stretch">
            <VStack gap={3} textAlign="center">
              <Heading size="2xl" color="gray.800">
                How It Works
              </Heading>
              <Text fontSize="lg" color="gray.600" maxW="3xl">
                Getting started with TapGo is quick and easy
              </Text>
            </VStack>

            <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} gap={8}>
              {howItWorks.map((item, index) => (
                <VStack key={item.step} gap={4} position="relative">
                  <Box
                    bg="orange.500"
                    color="white"
                    w="16"
                    h="16"
                    borderRadius="full"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    fontSize="2xl"
                    fontWeight="bold"
                  >
                    {item.step}
                  </Box>
                  <Heading size="md" color="gray.800" textAlign="center">
                    {item.title}
                  </Heading>
                  <Text color="gray.600" textAlign="center" lineHeight="tall">
                    {item.description}
                  </Text>
                  {index < howItWorks.length - 1 && (
                    <Box
                      position="absolute"
                      top="8"
                      left="full"
                      w="full"
                      h="2px"
                      bg="orange.200"
                      display={{ base: 'none', lg: 'block' }}
                      zIndex={-1}
                    />
                  )}
                </VStack>
              ))}
            </SimpleGrid>
          </VStack>

          {}
          <Box bg="gray.50" borderRadius="2xl" p={{ base: 8, md: 12 }}>
            <VStack gap={8} maxW="3xl" mx="auto">
              <VStack gap={3} textAlign="center">
                <Heading size="2xl" color="gray.800">
                  Ready to Get Started?
                </Heading>
                <Text fontSize="lg" color="gray.600">
                  Fill out the form below and our partnership team will reach out within 24 hours
                </Text>
              </VStack>

              <Box
                as="form"
                onSubmit={handleSubmit}
                w="full"
                bg="white"
                p={8}
                borderRadius="xl"
                border="1px"
                borderColor="gray.200"
                shadow="lg"
              >
                <VStack gap={6}>
                  {feedback && (
                    <Box
                      w="full"
                      bg={feedback.status === 'success' ? 'green.50' : 'red.50'}
                      border="1px"
                      borderColor={feedback.status === 'success' ? 'green.200' : 'red.200'}
                      color={feedback.status === 'success' ? 'green.800' : 'red.800'}
                      px={4}
                      py={3}
                      borderRadius="lg"
                    >
                      <Text>{feedback.message}</Text>
                    </Box>
                  )}
                  <SimpleGrid columns={{ base: 1, md: 2 }} gap={6} w="full">
                    <Box>
                      <Text mb={2} fontWeight="medium" color="gray.700">
                        Restaurant Name *
                      </Text>
                      <Input
                        name="restaurantName"
                        value={formData.restaurantName}
                        onChange={handleChange}
                        placeholder="The Grill House"
                        size="lg"
                        required
                        borderColor="gray.300"
                        _focus={{ borderColor: 'orange.500', boxShadow: '0 0 0 1px var(--chakra-colors-orange-500)' }}
                      />
                    </Box>

                    <Box>
                      <Text mb={2} fontWeight="medium" color="gray.700">
                        Contact Person *
                      </Text>
                      <Input
                        name="contactName"
                        value={formData.contactName}
                        onChange={handleChange}
                        placeholder="John Doe"
                        size="lg"
                        required
                        borderColor="gray.300"
                        _focus={{ borderColor: 'orange.500', boxShadow: '0 0 0 1px var(--chakra-colors-orange-500)' }}
                      />
                    </Box>
                  </SimpleGrid>

                  <SimpleGrid columns={{ base: 1, md: 2 }} gap={6} w="full">
                    <Box>
                      <Text mb={2} fontWeight="medium" color="gray.700">
                        Email Address *
                      </Text>
                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="contact@restaurant.com"
                        size="lg"
                        required
                        borderColor="gray.300"
                        _focus={{ borderColor: 'orange.500', boxShadow: '0 0 0 1px var(--chakra-colors-orange-500)' }}
                      />
                    </Box>

                    <Box>
                      <Text mb={2} fontWeight="medium" color="gray.700">
                        Phone Number *
                      </Text>
                      <Input
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+968 9123 4567"
                        size="lg"
                        required
                        borderColor="gray.300"
                        _focus={{ borderColor: 'orange.500', boxShadow: '0 0 0 1px var(--chakra-colors-orange-500)' }}
                      />
                    </Box>
                  </SimpleGrid>

                  <Box w="full">
                    <Text mb={2} fontWeight="medium" color="gray.700">
                      Restaurant Location *
                    </Text>
                    <Input
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="Al Khuwair, Muscat"
                      size="lg"
                      required
                      borderColor="gray.300"
                      _focus={{ borderColor: 'orange.500', boxShadow: '0 0 0 1px var(--chakra-colors-orange-500)' }}
                    />
                  </Box>

                  <Button
                    type="submit"
                    colorScheme="orange"
                    size="lg"
                    w="full"
                    loading={isSubmitting}
                    loadingText="Submitting..."
                    _hover={{ transform: 'translateY(-2px)', boxShadow: 'lg' }}
                    transition="all 0.3s"
                  >
                    Apply Now
                  </Button>
                </VStack>
              </Box>
            </VStack>
          </Box>

          {}
          <Box
            bg="gradient-to-br from-orange-500 to-red-600"
            borderRadius="2xl"
            p={12}
            textAlign="center"
          >
            <VStack gap={6}>
              <Heading size="xl" color="white">
                Questions About Partnership?
              </Heading>
              <Text fontSize="lg" color="white" maxW="2xl">
                Our partnership team is here to help. Contact us for more information about joining TapGo.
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
                  _hover={{ bg: 'gray.100' }}
                  transition="all 0.3s"
                  display="inline-flex"
                  alignItems="center"
                  justifyContent="center"
                >
                  Contact Us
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
                  Call Us Now
                </Link>
              </HStack>
            </VStack>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
}
