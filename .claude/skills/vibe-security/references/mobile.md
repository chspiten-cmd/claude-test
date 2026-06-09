# Mobile Security (React Native / Expo)

## API Keys & Secrets

All API keys and secrets in the JavaScript bundle are extractable — even with Hermes bytecode compilation. Configuration values baked at build time — whether through `react-native-config`, `EXPO_PUBLIC_` variables, or environment settings — remain exposed. The recommended solution is implementing a backend proxy that holds secrets while the mobile app communicates through authenticated endpoints.

## Token Storage

Never rely on `AsyncStorage` for sensitive credentials. Instead, use encrypted device storage:
- **Expo projects**: `expo-secure-store`
- **Bare React Native**: `react-native-keychain`

Unencrypted plaintext on disk becomes trivially readable on rooted or jailbroken devices.

## Deep Link Risks

Deep link parameters demand rigorous validation since any app can trigger them. Avoid embedding sensitive information in URLs and require user confirmation for consequential actions initiated through deep links.

## Biometric Authentication

Simple success flags from biometric checks can be bypassed on compromised devices. Proper implementation requires cryptographic verification: a server-issued challenge signed by a hardware-backed key, which the server then validates — preventing signature forgery even if the biometric check itself is circumvented.
