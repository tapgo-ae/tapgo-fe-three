"use client"

import { ChakraProvider, createSystem, defaultConfig, SystemConfig } from "@chakra-ui/react"
import {
  ColorModeProvider,
  type ColorModeProviderProps,
} from "./color-mode"

const system = createSystem({
  ...defaultConfig,
  cssVarsPrefix: "chakra", 
  preflight: false, 
})

export function Provider(props: ColorModeProviderProps) {
  return (
    <ChakraProvider value={system}>
      <ColorModeProvider {...props} />
    </ChakraProvider>
  )
}
