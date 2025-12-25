'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  SimpleGrid,
  Icon,
  Input,
  Textarea,
  Button,
} from '@chakra-ui/react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

export default function ContactPage() {
  
  useEffect(() => {
    document.title = 'Contact - TapGo';
  }, []);
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [feedback, setFeedback] = useState<{ status: 'success' | 'error'; message: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    setTimeout(() => {
      setFeedback({
        status: 'success',
        message: "We'll get back to you within 24 hours.",
      });
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: FaPhone,
      title: 'Phone',
      details: ['+968 9123 4567', '+968 9123 4568'],
      color: 'blue',
    },
    {
      icon: FaEnvelope,
      title: 'Email',
      details: ['support@tapgo.om', 'hello@tapgo.om'],
      color: 'green',
    },
    {
      icon: FaMapMarkerAlt,
      title: 'Address',
      details: ['Al Khuwair, Muscat', 'Sultanate of Oman'],
      color: 'red',
    },
    {
      icon: FaClock,
      title: 'Working Hours',
      details: ['Mon - Sun: 8:00 AM - 11:00 PM', '24/7 Emergency Support'],
      color: 'purple',
    },
  ];

  return (
    <Box bg="white" minH="100vh">
      {}
      <Box bg="gradient-to-br from-orange-500 to-red-600" color="white" py={20}>
        <Container maxW="7xl">
          <VStack gap={6} textAlign="center">
            <Heading size="3xl" fontWeight="bold">
              Contact Us
            </Heading>
            <Text fontSize="xl" maxW="3xl" lineHeight="tall">
              Have a question or feedback? We'd love to hear from you. Our team is here to help!
            </Text>
          </VStack>
        </Container>
      </Box>

      <Container maxW="7xl" py={20}>
        <SimpleGrid columns={{ base: 1, lg: 2 }} gap={12}>
          {/* Contact Form */}
          <VStack gap={6} align="stretch">
            <VStack gap={3} align="start">
              <Heading size="xl" color="gray.800">
                Send us a Message
              </Heading>
              <Text color="gray.600" fontSize="lg">
                Fill out the form below and we'll get back to you as soon as possible.
              </Text>
            </VStack>

            <Box
              as="form"
              onSubmit={handleSubmit}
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
                <Box w="full">
                  <Text mb={2} fontWeight="medium" color="gray.700">
                    Full Name *
                  </Text>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    size="lg"
                    required
                    borderColor="gray.300"
                    _focus={{ borderColor: 'orange.500', boxShadow: '0 0 0 1px var(--chakra-colors-orange-500)' }}
                  />
                </Box>

                <Box w="full">
                  <Text mb={2} fontWeight="medium" color="gray.700">
                    Email Address *
                  </Text>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    size="lg"
                    required
                    borderColor="gray.300"
                    _focus={{ borderColor: 'orange.500', boxShadow: '0 0 0 1px var(--chakra-colors-orange-500)' }}
                  />
                </Box>

                <Box w="full">
                  <Text mb={2} fontWeight="medium" color="gray.700">
                    Phone Number
                  </Text>
                  <Input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+968 9123 4567"
                    size="lg"
                    borderColor="gray.300"
                    _focus={{ borderColor: 'orange.500', boxShadow: '0 0 0 1px var(--chakra-colors-orange-500)' }}
                  />
                </Box>

                <Box w="full">
                  <Text mb={2} fontWeight="medium" color="gray.700">
                    Subject *
                  </Text>
                  <Input
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="How can we help?"
                    size="lg"
                    required
                    borderColor="gray.300"
                    _focus={{ borderColor: 'orange.500', boxShadow: '0 0 0 1px var(--chakra-colors-orange-500)' }}
                  />
                </Box>

                <Box w="full">
                  <Text mb={2} fontWeight="medium" color="gray.700">
                    Message *
                  </Text>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us more about your inquiry..."
                    rows={6}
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
                  loadingText="Sending..."
                  _hover={{ transform: 'translateY(-2px)', boxShadow: 'lg' }}
                  transition="all 0.3s"
                >
                  Send Message
                </Button>
              </VStack>
            </Box>
          </VStack>

          {}
          <VStack gap={6} align="stretch">
            <VStack gap={3} align="start">
              <Heading size="xl" color="gray.800">
                Get in Touch
              </Heading>
              <Text color="gray.600" fontSize="lg">
                Reach out to us through any of these channels
              </Text>
            </VStack>

            <VStack gap={6} align="stretch">
              {contactInfo.map((info) => (
                <Box
                  key={info.title}
                  bg="gray.50"
                  p={6}
                  borderRadius="xl"
                  border="1px"
                  borderColor="gray.200"
                  _hover={{ bg: 'orange.50', borderColor: 'orange.200' }}
                  transition="all 0.3s"
                >
                  <VStack align="start" gap={3}>
                    <Box
                      bg={`${info.color}.500`}
                      p={3}
                      borderRadius="full"
                      color="white"
                    >
                      <Icon as={info.icon} boxSize={6} />
                    </Box>
                    <Heading size="md" color="gray.800">
                      {info.title}
                    </Heading>
                    {info.details.map((detail, idx) => (
                      <Text key={idx} color="gray.600" fontSize="md">
                        {detail}
                      </Text>
                    ))}
                  </VStack>
                </Box>
              ))}
            </VStack>

            {}
            <Box
              bg="gray.200"
              h="300px"
              borderRadius="xl"
              overflow="hidden"
              position="relative"
            >
              <Box
                position="absolute"
                top="50%"
                left="50%"
                transform="translate(-50%, -50%)"
                textAlign="center"
              >
                <Icon as={FaMapMarkerAlt} boxSize={12} color="orange.500" mb={4} />
                <Text color="gray.600" fontWeight="medium">
                  Map Coming Soon
                </Text>
              </Box>
            </Box>
          </VStack>
        </SimpleGrid>

        {}
        <Box
          mt={16}
          p={8}
          bg="gradient-to-br from-orange-500 to-red-600"
          borderRadius="2xl"
          textAlign="center"
        >
          <VStack gap={4}>
            <Heading size="lg" color="white">
              Looking for Quick Answers?
            </Heading>
            <Text fontSize="lg" color="white">
              Check out our FAQ section for instant answers to common questions.
            </Text>
            <Button
              onClick={() => router.push('/help')}
              size="lg"
              bg="white"
              color="orange.600"
              _hover={{ bg: 'gray.100' }}
              px={8}
            >
              Visit Help Center
            </Button>
          </VStack>
        </Box>
      </Container>
    </Box>
  );
}
