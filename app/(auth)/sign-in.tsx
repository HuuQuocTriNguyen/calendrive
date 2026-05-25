import { useSignIn } from '@clerk/clerk-expo';
import { Link, router } from 'expo-router';
import { styled } from 'nativewind';
import { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context';

const SafeAreaView = styled(RNSafeAreaView);

export default function SignInScreen() {
  const { signIn, setActive, isLoaded } = useSignIn();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const onSignIn = async () => {
    if (!isLoaded) return;

    try {
      setLoading(true);

      const completeSignIn = await signIn.create({
        identifier,
        password,
      });

      await setActive({ session: completeSignIn.createdSessionId });

      router.replace('/(tabs)');
    } catch (err: any) {
      Alert.alert('Lỗi', err.errors?.[0]?.message || 'Đăng nhập thất bại');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="screen">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <View className="flex-1 justify-center px-5">
          {/* BRAND */}
          <View className="mb-10 items-center">
            <View className="mb-5 size-24 items-center justify-center rounded-3xl bg-primary">
              <Text className="text-4xl font-sans-extrabold text-white">
                D
              </Text>
            </View>

            <Text className="text-4xl font-sans-extrabold text-primary">
              DriveSmart
            </Text>

            <Text className="mt-3 text-center text-base font-sans-medium text-muted-foreground">
              Hệ thống quản lý học lái thông minh
            </Text>
          </View>

          {/* CARD */}
          <View className="rounded-3xl bg-card p-5 shadow-sm">
            <Text className="mb-6 text-3xl font-sans-bold text-primary">
              Đăng nhập
            </Text>

            {/* IDENTIFIER */}
            <View className="mb-4">
              <Text className="input-label">
                Email hoặc số điện thoại
              </Text>

              <TextInput
                value={identifier}
                onChangeText={setIdentifier}
                placeholder="example@gmail.com"
                placeholderTextColor="#6b7280"
                autoCapitalize="none"
                className="input"
              />
            </View>

            {/* PASSWORD */}
            <View>
              <Text className="input-label">
                Mật khẩu
              </Text>

              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                placeholderTextColor="#6b7280"
                secureTextEntry
                className="input"
              />
            </View>

            {/* BUTTON */}
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={onSignIn}
              disabled={loading}
              className="primary-button mt-6"
            >
              <Text className="primary-button-text">
                {loading ? 'Đang xử lý...' : 'Đăng nhập'}
              </Text>
            </TouchableOpacity>

            {/* FOOTER */}
            <View className="mt-6 flex-row justify-center gap-1">
              <Text className="text-sm font-sans-medium text-muted-foreground">
                Chưa có tài khoản?
              </Text>

              <Link href="/(auth)/sign-up">
                <Text className="text-sm font-sans-bold text-primary">
                  Đăng ký
                </Text>
              </Link>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}