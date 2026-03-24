export interface DesignSystemMetadata {
  product: string
  version: string
  notes: string
}

export interface PrimaryColor {
  '50': string
  '100': string
  '200': string
  '300': string
  '400': string
  '500': string
  '600': string
  '700': string
  '800': string
  '900': string
  name: string
  description: string
  contrastText: string
  usage: string
}

export interface AccentColor {
  name: string
  hex: string
  contrastText: string
  usage: string
}

export interface NeutralColors {
  background: string
  surface: string
  panel: string
  muted: string
  border: string
  textPrimary: string
  textSecondary: string
  placeholder: string
  usage: string
}

export interface UtilityColors {
  success: string
  warning: string
  danger: string
  info: string
}

export interface Shadows {
  elevationLight: string
  elevationHeavy: string
}

export interface ColorPalette {
  primary: PrimaryColor
  accent: AccentColor
  support: AccentColor
  neutral: NeutralColors
  utility: UtilityColors
  shadows: Shadows
}

export interface FontExample {
  size: string
  lineHeight: string
  letterSpacing: string
  weight: number
}

export interface HeadingFont {
  'font-family': string
  weights: number[]
  usage: string
  examples: {
    h1: FontExample
    h2: FontExample
    h3: FontExample
  }
  fallbacks: string
}

export interface BodyFont {
  'font-family': string
  weights: number[]
  usage: string
  examples: {
    body: FontExample
    small: FontExample
    caption: FontExample
  }
  fallbacks: string
}

export interface MonospaceFont {
  'font-family': string
  usage: string
}

export interface TypographyScale {
  mobileScaleFactor: number
  desktopBase: string
  accessibilityGuidance: string
}

export interface ContrastPair {
  foreground: string
  background: string
  ratioNote: string
}

export interface TypographyToken {
  font: string
  size: string
  weight: number
}

export interface ColorTokens {
  brandPrimary: string
  brandPrimaryDark: string
  brandAccent: string
  brandSoft: string
  bg: string
  surface: string
  text: string
  mutedText: string
  border: string
}

export interface DesignSystem {
  metadata: DesignSystemMetadata
  colors: {
    intent: string
    palette: ColorPalette
  }
  typography: {
    intent: string
    fonts: {
      heading: HeadingFont
      body: BodyFont
      monospace: MonospaceFont
    }
    scale: TypographyScale
  }
  accessibility: {
    contrastGuidelines: string
    recommendedPairs: ContrastPair[]
  }
  tokens: {
    typographyTokens: Record<string, TypographyToken>
    colorTokens: ColorTokens
  }
  deliverables: {
    included: string[]
    recommendedNextSteps: string[]
  }
}
