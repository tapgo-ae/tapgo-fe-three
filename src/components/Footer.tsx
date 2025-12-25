'use client';

import React from 'react';
import Link from 'next/link';
import { Box, Container, Flex, Text, VStack, HStack, SimpleGrid, Heading, Icon } from '@chakra-ui/react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaApple, FaGooglePlay } from 'react-icons/fa';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const popularRestaurants = [
    { name: 'The Grill House', slug: 'the-grill-house' },
    { name: 'Sushi Paradise', slug: 'sushi-paradise' },
    { name: 'Pizza Corner', slug: 'pizza-corner' },
    { name: 'Burger Junction', slug: 'burger-junction' },
    { name: 'Spice Kitchen', slug: 'spice-kitchen' },
  ];

  const companyLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'Careers', href: '/careers' },
    { name: 'Contact Us', href: '/contact' },
    { name: 'Blog', href: '/blog' },
  ];

  const customerLinks = [
    { name: 'Help & FAQ', href: '/help' },
    { name: 'Track Order', href: '/order/track' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms & Conditions', href: '/terms' },
  ];

  const partnerLinks = [
    { name: 'Partner With Us', href: '/partner' },
    { name: 'Become a Delivery Partner', href: '/delivery-partner' },
    { name: 'Restaurant Dashboard', href: '/restaurant/login' },
  ];

  return (
    <Box
      as="footer"
      bg="gray.900"
      color="gray.300"
      py={{ base: 8, md: 12 }}
      mt={16}
      borderTop="1px"
      borderColor="gray.700"
    >
      <Container maxW="7xl">
        {}
        <SimpleGrid
          columns={{ base: 1, sm: 2, md: 3, lg: 5 }}
          gap={6}
          mb={8}
        >
          {}
          <VStack align="start" gap={3}>
            <Heading size="md" color="white" fontWeight="bold">
              TapGo
            </Heading>
            <Text fontSize="sm" color="gray.400">
              Your favorite food delivered hot & fresh to your doorstep
            </Text>
            {}
            <HStack gap={2} pt={1}>
              <Link href="https://facebook.com" target="_blank" aria-label="Facebook">
                <Box
                  as="span"
                  display="inline-flex"
                  p={2}
                  bg="gray.800"
                  borderRadius="md"
                  _hover={{ bg: 'blue.600' }}
                  transition="all 0.3s"
                >
                  <Icon as={FaFacebook} boxSize={5} />
                </Box>
              </Link>
              <Link href="https://twitter.com" target="_blank" aria-label="Twitter">
                <Box
                  as="span"
                  display="inline-flex"
                  p={2}
                  bg="gray.800"
                  borderRadius="md"
                  _hover={{ bg: 'blue.400' }}
                  transition="all 0.3s"
                >
                  <Icon as={FaTwitter} boxSize={5} />
                </Box>
              </Link>
              <Link href="https://instagram.com" target="_blank" aria-label="Instagram">
                <Box
                  as="span"
                  display="inline-flex"
                  p={2}
                  bg="gray.800"
                  borderRadius="md"
                  _hover={{ bg: 'pink.600' }}
                  transition="all 0.3s"
                >
                  <Icon as={FaInstagram} boxSize={5} />
                </Box>
              </Link>
              <Link href="https://linkedin.com" target="_blank" aria-label="LinkedIn">
                <Box
                  as="span"
                  display="inline-flex"
                  p={2}
                  bg="gray.800"
                  borderRadius="md"
                  _hover={{ bg: 'blue.700' }}
                  transition="all 0.3s"
                >
                  <Icon as={FaLinkedin} boxSize={5} />
                </Box>
              </Link>
            </HStack>
          </VStack>

          {}
          <VStack align="start" gap={3}>
            <Heading size="sm" color="white" mb={2}>
              Company
            </Heading>
            {companyLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Text
                  fontSize="sm"
                  _hover={{ color: 'white', textDecoration: 'underline' }}
                  transition="all 0.2s"
                >
                  {link.name}
                </Text>
              </Link>
            ))}
          </VStack>

          {}
          <VStack align="start" gap={3}>
            <Heading size="sm" color="white" mb={2}>
              Support
            </Heading>
            {customerLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Text
                  fontSize="sm"
                  _hover={{ color: 'white', textDecoration: 'underline' }}
                  transition="all 0.2s"
                >
                  {link.name}
                </Text>
              </Link>
            ))}
          </VStack>

          {}
          <VStack align="start" gap={3}>
            <Heading size="sm" color="white" mb={2}>
              Partners
            </Heading>
            {partnerLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Text
                  fontSize="sm"
                  _hover={{ color: 'white', textDecoration: 'underline' }}
                  transition="all 0.2s"
                >
                  {link.name}
                </Text>
              </Link>
            ))}
          </VStack>

          {}
          <VStack align="start" gap={3}>
            <Heading size="sm" color="white" mb={2}>
              Popular Restaurants
            </Heading>
            {popularRestaurants.map((restaurant) => (
              <Link key={restaurant.slug} href={`/restaurants/${restaurant.slug}`}>
                <Text
                  fontSize="sm"
                  _hover={{ color: 'white', textDecoration: 'underline' }}
                  transition="all 0.2s"
                >
                  {restaurant.name}
                </Text>
              </Link>
            ))}
          </VStack>
        </SimpleGrid>

        {}
        <Box
          py={6}
          borderY="1px"
          borderColor="gray.700"
          mb={6}
        >
          <Heading size="sm" color="white" mb={3} textAlign="center">
            Download Our App
          </Heading>
          <Flex
            gap={3}
            justify="center"
            flexWrap="wrap"
          >
            <Link href="#" aria-label="Download on App Store">
              <Flex
                align="center"
                gap={2.5}
                px={5}
                py={2.5}
                bg="gray.800"
                borderRadius="md"
                _hover={{ bg: 'gray.700' }}
                transition="all 0.3s"
              >
                <Icon as={FaApple} boxSize={7} color="white" />
                <Box>
                  <Text fontSize="xs" color="gray.400">Download on the</Text>
                  <Text fontSize="sm" color="white" fontWeight="semibold">App Store</Text>
                </Box>
              </Flex>
            </Link>
            <Link href="#" aria-label="Get it on Google Play">
              <Flex
                align="center"
                gap={2.5}
                px={5}
                py={2.5}
                bg="gray.800"
                borderRadius="md"
                _hover={{ bg: 'gray.700' }}
                transition="all 0.3s"
              >
                <Icon as={FaGooglePlay} boxSize={6} color="white" />
                <Box>
                  <Text fontSize="xs" color="gray.400">Get it on</Text>
                  <Text fontSize="sm" color="white" fontWeight="semibold">Google Play</Text>
                </Box>
              </Flex>
            </Link>
          </Flex>
        </Box>

        {}
        <Flex
          direction={{ base: 'column', md: 'row' }}
          justify="space-between"
          align="center"
          gap={3}
          pt={6}
        >
          <Text fontSize="sm" color="gray.500" textAlign={{ base: 'center', md: 'left' }}>
            © {currentYear} TapGo. All rights reserved.
          </Text>
          <HStack gap={6} fontSize="sm">
            <Link href="/privacy">
              <Text color="gray.400" _hover={{ color: 'white' }}>Privacy</Text>
            </Link>
            <Link href="/terms">
              <Text color="gray.400" _hover={{ color: 'white' }}>Terms</Text>
            </Link>
            <Link href="/sitemap">
              <Text color="gray.400" _hover={{ color: 'white' }}>Sitemap</Text>
            </Link>
          </HStack>
        </Flex>
      </Container>
    </Box>
  );
};

export default Footer;
