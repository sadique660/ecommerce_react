# Shopstick mobile app

Expo + React Native storefront using the existing Express API in `../server`.

## Setup

1. Install a recent Node.js LTS release.
2. In this directory, run `npm install`.
3. Copy `.env.example` to `.env` and set `EXPO_PUBLIC_API_URL` to an address reachable by your phone/emulator. Android emulator default is `http://10.0.2.2:4000`; for a physical phone, use your computer's LAN IP and ensure the server listens on the network.
4. Start the backend from `../server` with `npm start`.
5. Run `npx expo start` and open the project in Expo Go or a development build.

Login and signup use the current `/api/user/signin` and `/api/user/signup` endpoints. Signup requires name, email and password. The home screen reads products, featured products and categories from the existing API. Cart state is local to the app session. The backend currently has no mobile checkout or OTP route.
