'use client';

import { useEffect } from 'react';
import { Box, Container, Heading, Text, VStack, Link } from '@chakra-ui/react';

export default function PrivacyPage() {
  
  useEffect(() => {
    document.title = 'Privacy Policy - TapGo';
  }, []);
  const sections = [
    {
      title: '1. Information We Collect',
      subsections: [
        {
          subtitle: 'Personal Information',
          points: [
            'Name, email address, and phone number',
            'Delivery addresses',
            'Payment information (processed securely through our payment partners)',
            'Order history and preferences',
          ],
        },
        {
          subtitle: 'Usage Information',
          points: [
            'Device information and IP address',
            'Browser type and operating system',
            'Pages visited and time spent on our platform',
            'Location data (with your permission)',
          ],
        },
      ],
    },
    {
      title: '2. How We Use Your Information',
      points: [
        'Process and fulfill your food orders',
        'Communicate order status and delivery updates',
        'Provide customer support',
        'Send promotional offers and updates (with your consent)',
        'Improve our services and user experience',
        'Prevent fraud and ensure platform security',
        'Comply with legal obligations',
      ],
    },
    {
      title: '3. Information Sharing',
      content: `We share your information only in the following circumstances:`,
      points: [
        'With restaurant partners to fulfill your orders',
        'With delivery partners to complete deliveries',
        'With payment processors to handle transactions',
        'With service providers who assist in our operations',
        'When required by law or to protect our legal rights',
        'With your explicit consent',
      ],
      note: `We never sell your personal information to third parties.`,
    },
    {
      title: '4. Data Security',
      content: `We implement industry-standard security measures to protect your personal information:`,
      points: [
        'Encryption of sensitive data in transit and at rest',
        'Secure payment processing through PCI-DSS compliant providers',
        'Regular security audits and vulnerability assessments',
        'Access controls and authentication mechanisms',
        'Employee training on data privacy and security',
      ],
    },
    {
      title: '5. Cookies and Tracking Technologies',
      content: `We use cookies and similar technologies to:`,
      points: [
        'Remember your preferences and settings',
        'Authenticate your account',
        'Analyze platform usage and performance',
        'Deliver personalized content and advertisements',
      ],
      note: `You can control cookie preferences through your browser settings.`,
    },
    {
      title: '6. Your Privacy Rights',
      content: `You have the following rights regarding your personal data:`,
      points: [
        'Access: Request a copy of your personal information',
        'Correction: Update or correct inaccurate information',
        'Deletion: Request deletion of your personal data',
        'Restriction: Limit how we use your information',
        'Portability: Receive your data in a portable format',
        'Objection: Object to certain data processing activities',
        'Withdraw Consent: Opt-out of marketing communications',
      ],
    },
    {
      title: '7. Data Retention',
      content: `We retain your personal information for as long as necessary to:`,
      points: [
        'Provide our services to you',
        'Comply with legal obligations',
        'Resolve disputes and enforce agreements',
        'Maintain business records',
      ],
      note: `Once your data is no longer needed, we securely delete or anonymize it.`,
    },
    {
      title: '8. Children\'s Privacy',
      content: `Our services are not intended for children under 18 years of age. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately.`,
    },
    {
      title: '9. Third-Party Links',
      content: `Our platform may contain links to third-party websites or services. We are not responsible for the privacy practices of these third parties. We encourage you to review their privacy policies before providing any personal information.`,
    },
    {
      title: '10. International Data Transfers',
      content: `Your information may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place to protect your data in accordance with this Privacy Policy.`,
    },
    {
      title: '11. Changes to This Privacy Policy',
      content: `We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new Privacy Policy on this page and updating the "Last Updated" date. Your continued use of our services after changes are posted constitutes acceptance of the updated policy.`,
    },
    {
      title: '12. Contact Us',
      content: `If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:`,
      contact: {
        email: 'privacy@tapgo.om',
        phone: '+968 9123 4567',
        address: 'Al Khuwair, Muscat, Sultanate of Oman',
      },
    },
  ];

  return (
    <Box bg="white" minH="100vh">
      {}
      <Box bg="gradient-to-br from-orange-500 to-red-600" color="white" py={20}>
        <Container maxW="7xl">
          <VStack gap={4} textAlign="center">
            <Heading size="3xl" fontWeight="bold">
              Privacy Policy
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
            At TapGo, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose,
            and safeguard your information when you use our food delivery platform. Please read this privacy policy
            carefully. If you do not agree with the terms of this privacy policy, please do not access the site.
          </Text>

          {sections.map((section, index) => (
            <Box key={index} bg="white" p={6} borderRadius="lg" border="1px" borderColor="gray.200">
              <Heading size="md" color="gray.800" mb={4}>
                {section.title}
              </Heading>

              {section.content && (
                <Text color="gray.600" lineHeight="tall" mb={section.points ? 4 : 0}>
                  {section.content}
                </Text>
              )}

              {section.subsections && (
                <VStack gap={4} align="stretch">
                  {section.subsections.map((subsection, idx) => (
                    <Box key={idx}>
                      <Heading size="sm" color="gray.700" mb={3}>
                        {subsection.subtitle}
                      </Heading>
                      <Box
                        as="ul"
                        pl={4}
                        display="grid"
                        rowGap={2}
                        color="gray.600"
                        lineHeight="tall"
                        listStyleType="disc"
                      >
                        {subsection.points.map((point, pidx) => (
                          <Box as="li" key={pidx}>{point}</Box>
                        ))}
                      </Box>
                    </Box>
                  ))}
                </VStack>
              )}

              {section.points && !section.subsections && (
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

              {section.note && (
                <Box bg="blue.50" p={4} borderRadius="md" mt={4}>
                  <Text color="blue.800" fontSize="sm" fontWeight="medium">
                    Note: {section.note}
                  </Text>
                </Box>
              )}

              {section.contact && (
                <VStack gap={2} align="start" mt={4} pl={4}>
                  <Text color="gray.600">
                    <strong>Email:</strong> {section.contact.email}
                  </Text>
                  <Text color="gray.600">
                    <strong>Phone:</strong> {section.contact.phone}
                  </Text>
                  <Text color="gray.600">
                    <strong>Address:</strong> {section.contact.address}
                  </Text>
                </VStack>
              )}
            </Box>
          ))}

          {}
          <Box bg="orange.50" p={8} borderRadius="xl" border="2px" borderColor="orange.200" mt={8}>
            <VStack gap={4} align="start">
              <Heading size="md" color="orange.700">
                Key Privacy Highlights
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
                <Box as="li">We never sell your personal information</Box>
                <Box as="li">You have full control over your data</Box>
                <Box as="li">We use industry-standard encryption</Box>
                <Box as="li">You can request data deletion at any time</Box>
                <Box as="li">We are transparent about data collection and use</Box>
              </Box>
            </VStack>
          </Box>

          {}
          <Box bg="gray.50" p={8} borderRadius="xl" textAlign="center">
            <Heading size="md" color="gray.800" mb={4}>
              Privacy Questions or Concerns?
            </Heading>
            <Text color="gray.600" mb={6}>
              Our privacy team is here to help. Contact us anytime with questions about how we handle your data.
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
              Contact Privacy Team
            </Link>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
}
