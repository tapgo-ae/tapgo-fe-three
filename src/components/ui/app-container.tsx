"use client";

import { Box } from "@chakra-ui/react";
import { ReactNode } from "react";
import Footer from "../Footer";
import { MiniFooter } from "../MiniFooter";
import { getFeatureFlags } from "@/utils/feature-flags";

interface AppContainerProps {
  children: ReactNode;
}

export function AppContainer({ children }: AppContainerProps) {
  const flags = getFeatureFlags();

  return (
    <Box
      minH="100vh"
      bg="white"
      w="100%"
      position="relative"
      display="flex"
      flexDirection="column"
    >
      <Box flex="1">
        {children}
      </Box>
      {}
      {flags.showMaxFooter && <Footer />}
      {!flags.showMaxFooter && flags.showMiniFooter && <MiniFooter />}
    </Box>
  );
}
