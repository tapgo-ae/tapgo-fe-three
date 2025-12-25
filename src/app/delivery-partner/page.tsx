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
import {
  FaMotorcycle,
  FaMoneyBillWave,
  FaClock,
  FaMobileAlt,
  FaRoute,
  FaShieldAlt,
} from 'react-icons/fa';

export default function DeliveryPartnerPage() {
  
  useEffect(() => {
    document.title = 'Become a Delivery Partner - TapGo';
  }, []);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    vehicleType: '',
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
        message: 'Our team will contact you within 24 hours to complete the onboarding process.',
      });
      setFormData({ fullName: '', email: '', phone: '', city: '', vehicleType: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const benefits = [
    {
      icon: FaMoneyBillWave,
      title: 'Competitive Earnings',
      description: 'Earn competitive rates per delivery plus tips. The more you deliver, the more you earn.',
      color: 'green',
    },
    {
      icon: FaClock,
      title: 'Flexible Schedule',
      description: 'Work when you want. Choose your own hours and work as much or as little as you like.',
      color: 'blue',
    },
    {
      icon: FaMobileAlt,
      title: 'Easy-to-Use App',
      description: 'Our driver app makes it simple to accept orders, navigate, and track your earnings.',
      color: 'purple',
    },
    {
      icon: FaRoute,
      title: 'Smart Routing',
      description: 'Get optimized delivery routes to maximize your deliveries and minimize travel time.',
      color: 'orange',
    },
    {
      icon: FaShieldAlt,
      title: 'Insurance Coverage',
      description: 'All delivery partners are covered by insurance while making deliveries.',
      color: 'red',
    },
    {
      icon: FaMotorcycle,
      title: 'Vehicle Support',
      description: 'We provide maintenance support and fuel discounts for active delivery partners.',
      color: 'teal',
    },
  ];

  const stats = [
    { number: '500+', label: 'Active Delivery Partners' },
    { number: '200+', label: 'Average Daily Deliveries' },
    { number: '2,500 OMR', label: 'Average Monthly Earnings' },
    { number: '4.8/5', label: 'Partner Satisfaction' },
  ];

  const requirements = [
    'Must be 18 years or older',
    'Valid Omani driving license',
    'Own a motorcycle, car, or bicycle',
    'Smartphone with GPS',
    'Valid insurance for your vehicle',
    'Good knowledge of local areas',
  ];

  const howItWorks = [
    {
      step: '1',
      title: 'Apply Online',
      description: 'Fill out the application form with your details and vehicle information.',
    },
    {
      step: '2',
      title: 'Get Verified',
      description: 'Submit your documents and complete a background check (usually within 24 hours).',
    },
    {
      step: '3',
      title: 'Training & Onboarding',
      description: 'Attend a short orientation session and learn how to use the driver app.',
    },
    {
      step: '4',
      title: 'Start Delivering',
      description: 'Go online and start accepting deliveries whenever you want to work!',
    },
  ];

  return (
    <Box bg="white" minH="100vh">
      {}
      <Box bg="gradient-to-br from-orange-500 to-red-600" color="white" py={20}>
        <Container maxW="7xl">
          <VStack gap={6} textAlign="center">
            <Heading size="3xl" fontWeight="bold">
              Become a Delivery Partner
            </Heading>
            <Text fontSize="xl" maxW="3xl" lineHeight="tall">
              Earn money on your own schedule. Deliver food with TapGo and be your own boss.
            </Text>
          </VStack>
        </Container>
      </Box>

      <Container maxW="7xl" py={20}>
        <VStack gap={20} align="stretch">
          {}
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

          {}
          <VStack gap={8} align="stretch">
            <VStack gap={3} textAlign="center">
              <Heading size="2xl" color="gray.800">
                Why Deliver With TapGo?
              </Heading>
              <Text fontSize="lg" color="gray.600" maxW="3xl">
                Join hundreds of delivery partners earning money while exploring your city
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
                Requirements
              </Heading>
              <Text fontSize="lg" color="gray.600" maxW="3xl">
                Make sure you meet these basic requirements before applying
              </Text>
            </VStack>

            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={4}>
              {requirements.map((requirement, index) => (
                <HStack
                  key={index}
                  bg="gray.50"
                  p={6}
                  borderRadius="lg"
                  border="1px"
                  borderColor="gray.200"
                  gap={3}
                >
                  <Box
                    bg="orange.500"
                    color="white"
                    w="8"
                    h="8"
                    borderRadius="full"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    fontWeight="bold"
                    flexShrink={0}
                  >
                    ✓
                  </Box>
                  <Text color="gray.700" fontWeight="medium">
                    {requirement}
                  </Text>
                </HStack>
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
                Getting started is quick and easy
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
                  Ready to Start Earning?
                </Heading>
                <Text fontSize="lg" color="gray.600">
                  Fill out the form below to begin your application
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
                        Full Name *
                      </Text>
                      <Input
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Ahmed Al-Said"
                        size="lg"
                        required
                        borderColor="gray.300"
                        _focus={{ borderColor: 'orange.500', boxShadow: '0 0 0 1px var(--chakra-colors-orange-500)' }}
                      />
                    </Box>

                    <Box>
                      <Text mb={2} fontWeight="medium" color="gray.700">
                        Email Address *
                      </Text>
                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="ahmed@example.com"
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

                    <Box>
                      <Text mb={2} fontWeight="medium" color="gray.700">
                        City *
                      </Text>
                      <Input
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="Muscat"
                        size="lg"
                        required
                        borderColor="gray.300"
                        _focus={{ borderColor: 'orange.500', boxShadow: '0 0 0 1px var(--chakra-colors-orange-500)' }}
                      />
                    </Box>
                  </SimpleGrid>

                  <Box w="full">
                    <Text mb={2} fontWeight="medium" color="gray.700">
                      Vehicle Type *
                    </Text>
                    <Input
                      name="vehicleType"
                      value={formData.vehicleType}
                      onChange={handleChange}
                      placeholder="e.g., Motorcycle, Car, Bicycle"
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

                  <Text fontSize="sm" color="gray.500" textAlign="center">
                    By applying, you agree to our Terms & Conditions and Privacy Policy
                  </Text>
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
                Questions About Becoming a Partner?
              </Heading>
              <Text fontSize="lg" color="white" maxW="2xl">
                Our team is here to help answer any questions you have about delivering with TapGo.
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
