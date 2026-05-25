import { TokenCache } from "@clerk/clerk-expo/token-cache";
import * as SecureStore from "expo-secure-store";

const createTokenCache = (): TokenCache => {
  return {
    getToken: async (key) => {
      try {
        return SecureStore.getItemAsync(key);
      } catch {
        return null;
      }
    },

    saveToken: async (key, value) => {
      try {
        await SecureStore.setItemAsync(key, value);
      } catch {}
    },
  };
};

export const tokenCache = createTokenCache();