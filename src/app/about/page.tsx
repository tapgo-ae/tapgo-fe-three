'use client';

import { useEffect } from 'react';
import { Box, Container, Heading, Text, VStack, SimpleGrid, Icon, Flex } from '@chakra-ui/react';
import { FaUsers, FaHeart, FaRocket, FaStar } from 'react-icons/fa';
import Link from 'next/link';

export default function AboutPage() {
  
  useEffect(() => {
    document.title = 'About - TapGo';
  }, []);
  const values = [
    {
      icon: FaHeart,
      title: 'Customer First',
      description: 'We put our customers at the heart of everything we do, ensuring the best food delivery experience.',
    },
    {
      icon: FaUsers,
      title: 'Community Driven',
      description: 'Supporting local restaurants and building stronger communities through food.',
    },
    {
      icon: FaRocket,
      title: 'Innovation',
      description: 'Constantly improving our technology to make food delivery faster and more reliable.',
    },
    {
      icon: FaStar,
      title: 'Quality',
      description: 'Partnering with the best restaurants to deliver exceptional food experiences.',
    },
  ];

  const stats = [
    { number: '1000+', label: 'Partner Restaurants' },
    { number: '50K+', label: 'Happy Customers' },
    { number: '100K+', label: 'Orders Delivered' },
    { number: '24/7', label: 'Customer Support' },
  ];

  return (
    <Box bg="white" minH="100vh">
      {}
      <Box bg="gradient-to-br from-orange-500 to-red-600" color="white" py={20}>
        <Container maxW="7xl">
          <VStack gap={6} textAlign="center">
            <Heading size="3xl" fontWeight="bold">
              About TapGo
            </Heading>
            <Text fontSize="xl" maxW="3xl" lineHeight="tall">
              Your favorite food, delivered with care. We connect hungry customers with the best local restaurants.
            </Text>
          </VStack>
        </Container>
      </Box>

      {}
      <Container maxW="7xl" py={20}>
        <VStack gap={12}>
          <VStack gap={4} textAlign="center" maxW="4xl">
            <Heading size="2xl" color="gray.800">
              Our Mission
            </Heading>
            <Text fontSize="lg" color="gray.600" lineHeight="tall">
              TapGo was founded with a simple mission: to make great food accessible to everyone. We believe that
              everyone deserves to enjoy delicious meals from their favorite restaurants, delivered hot and fresh
              to their doorstep. We're committed to supporting local businesses, creating job opportunities for
              delivery partners, and providing an exceptional experience for our customers.
            </Text>
          </VStack>

          {/* Stats Section */}
          <SimpleGrid columns={{ base: 2, md: 4 }} gap={8} w="full" py={12}>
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

          {/* Our Values */}
          <VStack gap={8} w="full" pt={12}>
            <Heading size="2xl" color="gray.800" textAlign="center">
              Our Values
            </Heading>
            <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} gap={8} w="full">
              {values.map((value) => (
                <VStack
                  key={value.title}
                  bg="gray.50"
                  p={8}
                  borderRadius="xl"
                  gap={4}
                  align="start"
                  _hover={{ bg: 'orange.50', transform: 'translateY(-4px)' }}
                  transition="all 0.3s"
                >
                  <Box
                    bg="orange.500"
                    p={4}
                    borderRadius="full"
                    color="white"
                  >
                    <Icon as={value.icon} boxSize={6} />
                  </Box>
                  <Heading size="md" color="gray.800">
                    {value.title}
                  </Heading>
                  <Text color="gray.600" lineHeight="tall">
                    {value.description}
                  </Text>
                </VStack>
              ))}
            </SimpleGrid>
          </VStack>

          {/* Our Story */}
          <VStack gap={6} textAlign="center" maxW="4xl" pt={12}>
            <Heading size="2xl" color="gray.800">
              Our Story
            </Heading>
            <VStack gap={4} align="start" fontSize="lg" color="gray.600" lineHeight="tall">
              <Text>
                TapGo started in 2024 with a vision to revolutionize food delivery. Our founders noticed that
                while there were many food delivery options available, none truly prioritized the needs of all
                three stakeholders: customers, restaurants, and delivery partners.
              </Text>
              <Text>
                We built TapGo from the ground up with cutting-edge technology and a customer-first approach.
                Our platform uses smart algorithms to ensure the fastest delivery times, while our commission
                structure is designed to be fair to restaurant partners.
              </Text>
              <Text>
                Today, TapGo serves thousands of customers across multiple cities, partnering with over 1,000
                restaurants and employing hundreds of delivery partners. But we're just getting started.
              </Text>
            </VStack>
          </VStack>

          {}
          <Box
            w="full"
            bg="gradient-to-br from-orange-500 to-red-600"
            borderRadius="2xl"
            p={12}
            mt={12}
            textAlign="center"
          >
            <VStack gap={6}>
              <Heading size="xl" color="white">
                Join Our Team
              </Heading>
              <Text fontSize="lg" color="white" maxW="2xl">
                We're always looking for talented individuals who share our passion for food and technology.
              </Text>
              <Flex gap={4} flexWrap="wrap" justify="center">
                <Link href="/careers">
                  <Box
                    as="button"
                    bg="white"
                    color="orange.600"
                    px={8}
                    py={4}
                    borderRadius="lg"
                    fontWeight="semibold"
                    fontSize="lg"
                    _hover={{ bg: 'gray.100' }}
                    transition="all 0.3s"
                  >
                    View Open Positions
                  </Box>
                </Link>
                <Link href="/partner">
                  <Box
                    as="button"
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
                  >
                    Partner With Us
                  </Box>
                </Link>
              </Flex>
            </VStack>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
}
