'use client';

import { useEffect } from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  SimpleGrid,
  Icon,
  HStack,
  Badge,
  Link,
} from '@chakra-ui/react';
import { FaCode, FaChartLine, FaUsers, FaPalette, FaTruck, FaHeadset, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

export default function CareersPage() {
  
  useEffect(() => {
    document.title = 'Careers - TapGo';
  }, []);
  const benefits = [
    {
      icon: FaChartLine,
      title: 'Competitive Salary',
      description: 'Industry-leading compensation packages with performance bonuses',
    },
    {
      icon: FaUsers,
      title: 'Great Team',
      description: 'Work with talented, passionate people who love what they do',
    },
    {
      icon: FaPalette,
      title: 'Learning & Growth',
      description: 'Continuous learning opportunities and career advancement',
    },
    {
      icon: FaHeadset,
      title: 'Work-Life Balance',
      description: 'Flexible working hours and remote work options',
    },
  ];

  const openPositions = [
    {
      title: 'Senior Full Stack Developer',
      department: 'Engineering',
      location: 'Muscat, Oman',
      type: 'Full-time',
      description: 'We\'re looking for an experienced full-stack developer to help build and scale our platform. Experience with React, Node.js, and PostgreSQL required.',
      color: 'blue',
    },
    {
      title: 'Product Designer',
      department: 'Design',
      location: 'Muscat, Oman',
      type: 'Full-time',
      description: 'Join our design team to create beautiful, intuitive experiences for our customers and restaurant partners. Experience with Figma and user research required.',
      color: 'purple',
    },
    {
      title: 'Marketing Manager',
      department: 'Marketing',
      location: 'Muscat, Oman',
      type: 'Full-time',
      description: 'Lead our marketing efforts to grow our customer base and brand presence. Experience in digital marketing and food delivery industry preferred.',
      color: 'green',
    },
    {
      title: 'Customer Success Manager',
      department: 'Support',
      location: 'Muscat, Oman',
      type: 'Full-time',
      description: 'Help our restaurant partners succeed by providing exceptional support and guidance. Strong communication skills and restaurant industry knowledge required.',
      color: 'orange',
    },
    {
      title: 'Mobile App Developer (iOS/Android)',
      department: 'Engineering',
      location: 'Muscat, Oman',
      type: 'Full-time',
      description: 'Build and maintain our mobile applications for iOS and Android. Experience with React Native or Kotlin Multiplatform preferred.',
      color: 'blue',
    },
    {
      title: 'Operations Manager',
      department: 'Operations',
      location: 'Muscat, Oman',
      type: 'Full-time',
      description: 'Oversee daily operations, delivery logistics, and restaurant partnerships. Experience in logistics or food delivery operations required.',
      color: 'red',
    },
  ];

  const values = [
    {
      title: 'Customer First',
      description: 'Everything we do is driven by creating the best experience for our customers',
    },
    {
      title: 'Innovation',
      description: 'We embrace new ideas and technologies to stay ahead of the curve',
    },
    {
      title: 'Collaboration',
      description: 'We work together as a team to achieve our goals',
    },
    {
      title: 'Integrity',
      description: 'We do the right thing, even when no one is watching',
    },
  ];

  return (
    <Box bg="white" minH="100vh">
      {}
      <Box bg="gradient-to-br from-orange-500 to-red-600" color="white" py={20}>
        <Container maxW="7xl">
          <VStack gap={6} textAlign="center">
            <Heading size="3xl" fontWeight="bold">
              Join Our Team
            </Heading>
            <Text fontSize="xl" maxW="3xl" lineHeight="tall">
              Help us transform the food delivery experience in Oman. We're building something special and we'd love
              for you to be part of it.
            </Text>
          </VStack>
        </Container>
      </Box>

      <Container maxW="7xl" py={20}>
        <VStack gap={20} align="stretch">
          {}
          <VStack gap={8} align="stretch">
            <VStack gap={3} textAlign="center">
              <Heading size="2xl" color="gray.800">
                Why Join TapGo?
              </Heading>
              <Text fontSize="lg" color="gray.600" maxW="3xl">
                We're more than just a food delivery company. We're building the future of how people connect with
                their favorite restaurants.
              </Text>
            </VStack>

            <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} gap={8}>
              {benefits.map((benefit) => (
                <Box
                  key={benefit.title}
                  bg="white"
                  p={6}
                  borderRadius="xl"
                  border="2px"
                  borderColor="gray.200"
                  textAlign="center"
                  _hover={{
                    borderColor: 'orange.400',
                    transform: 'translateY(-4px)',
                    shadow: 'lg',
                  }}
                  transition="all 0.3s"
                >
                  <VStack gap={4}>
                    <Box
                      bg="orange.100"
                      p={4}
                      borderRadius="full"
                      color="orange.600"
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
                Our Values
              </Heading>
              <Text fontSize="lg" color="gray.600" maxW="3xl">
                These core values guide everything we do
              </Text>
            </VStack>

            <SimpleGrid columns={{ base: 1, md: 2 }} gap={6}>
              {values.map((value) => (
                <Box
                  key={value.title}
                  bg="gray.50"
                  p={8}
                  borderRadius="xl"
                  border="1px"
                  borderColor="gray.200"
                >
                  <Heading size="md" color="gray.800" mb={3}>
                    {value.title}
                  </Heading>
                  <Text color="gray.600" lineHeight="tall">
                    {value.description}
                  </Text>
                </Box>
              ))}
            </SimpleGrid>
          </VStack>

          {}
          <VStack gap={8} align="stretch">
            <VStack gap={3} textAlign="center">
              <Heading size="2xl" color="gray.800">
                Open Positions
              </Heading>
              <Text fontSize="lg" color="gray.600" maxW="3xl">
                Find your perfect role and start making an impact
              </Text>
            </VStack>

            <VStack gap={6} align="stretch">
              {openPositions.map((position, index) => (
                <Box
                  key={index}
                  bg="white"
                  p={8}
                  borderRadius="xl"
                  border="2px"
                  borderColor="gray.200"
                  _hover={{
                    borderColor: `${position.color}.400`,
                    shadow: 'lg',
                  }}
                  transition="all 0.3s"
                >
                  <VStack gap={4} align="stretch">
                    <HStack justify="space-between" flexWrap="wrap" gap={4}>
                      <VStack align="start" gap={2}>
                        <Heading size="lg" color="gray.800">
                          {position.title}
                        </Heading>
                        <HStack gap={3} flexWrap="wrap">
                          <Badge
                            colorScheme={position.color}
                            fontSize="sm"
                            px={3}
                            py={1}
                            borderRadius="full"
                          >
                            {position.department}
                          </Badge>
                          <HStack gap={1} color="gray.600">
                            <Icon as={FaMapMarkerAlt} boxSize={4} />
                            <Text fontSize="sm">{position.location}</Text>
                          </HStack>
                          <HStack gap={1} color="gray.600">
                            <Icon as={FaClock} boxSize={4} />
                            <Text fontSize="sm">{position.type}</Text>
                          </HStack>
                        </HStack>
                      </VStack>
                      <Box
                        as="button"
                        bg={`${position.color}.500`}
                        color="white"
                        px={8}
                        py={3}
                        borderRadius="lg"
                        fontWeight="semibold"
                        _hover={{
                          bg: `${position.color}.600`,
                          transform: 'translateY(-2px)',
                        }}
                        transition="all 0.3s"
                        onClick={() => window.location.href = '/contact'}
                      >
                        Apply Now
                      </Box>
                    </HStack>
                    <Text color="gray.600" lineHeight="tall">
                      {position.description}
                    </Text>
                  </VStack>
                </Box>
              ))}
            </VStack>
          </VStack>

          {}
          <Box
            bg="gradient-to-br from-orange-500 to-red-600"
            borderRadius="2xl"
            p={12}
            textAlign="center"
          >
            <VStack gap={6}>
              <Heading size="xl" color="white">
                Don't See Your Role?
              </Heading>
              <Text fontSize="lg" color="white" maxW="2xl">
                We're always looking for talented people to join our team. Send us your resume and tell us how you
                can contribute to TapGo's success.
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
                  Get in Touch
                </Link>
                <Link
                  href="mailto:careers@tapgo.om"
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
                  Email Us
                </Link>
              </HStack>
            </VStack>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
}
