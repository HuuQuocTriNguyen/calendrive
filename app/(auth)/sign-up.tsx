import * as ImagePicker from 'expo-image-picker';

import { useSignUp } from '@clerk/clerk-expo';
import { Link, router } from 'expo-router';
import { styled } from 'nativewind';
import { useState } from 'react';
import {
    Alert,
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context';

const SafeAreaView = styled(RNSafeAreaView);

export default function SignUpScreen() {
    const { signUp, setActive, isLoaded } = useSignUp();

    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [cccd, setCccd] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [avatar, setAvatar] = useState<string | null>(null);

    const [loading, setLoading] = useState(false);

    const pickAvatar = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setAvatar(result.assets[0].uri);
    }
  };

  const onSignUp = async () => {
    if (!isLoaded) return;

    try {
      setLoading(true);

      const result = await signUp.create({
        emailAddress: email,
        phoneNumber: phone,
        password,
        unsafeMetadata: {
          fullName,
          cccd,
        },
      });

      await signUp.prepareEmailAddressVerification({
        strategy: 'email_code',
      });

      if (result.status === 'complete') {
        await setActive({ session: result.createdSessionId });

        router.replace('/(tabs)');
      } else {
        Alert.alert(
          'Xác minh cần thiết',
          'Kiểm tra email để xác minh tài khoản.'
        );
      }
    } catch (err: any) {
      Alert.alert('Lỗi', err.errors?.[0]?.message || 'Đăng ký thất bại');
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
        <ScrollView
          contentContainerStyle={{
            padding: 20,
            paddingBottom: 40,
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* HEADER */}
          <View className="mb-8 items-center">
            <Text className="text-4xl font-sans-extrabold text-primary">
              Tạo tài khoản
            </Text>
  
            <Text className="mt-3 text-center text-base font-sans-medium text-muted-foreground">
              Bắt đầu hành trình học lái của bạn
            </Text>
          </View>
  
          {/* AVATAR */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={pickAvatar}
            className="mb-8 items-center"
          >
            {avatar ? (
              <Image
                source={{ uri: avatar }}
                className="size-32 rounded-full"
              />
            ) : (
              <View className="size-32 items-center justify-center rounded-full bg-muted">
                <Text className="text-center text-base font-sans-semibold text-muted-foreground">
                  Chọn avatar
                </Text>
              </View>
            )}
          </TouchableOpacity>
  
          {/* FORM */}
          <View className="rounded-3xl bg-card p-5 shadow-sm">
            {/* FULL NAME */}
            <View className="mb-4">
              <Text className="input-label">
                Họ và tên
              </Text>
  
              <TextInput
                value={fullName}
                onChangeText={setFullName}
                placeholder="Nguyễn Văn A"
                placeholderTextColor="#6b7280"
                className="input"
              />
            </View>
  
            {/* EMAIL */}
            <View className="mb-4">
              <Text className="input-label">
                Email
              </Text>
  
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="example@gmail.com"
                placeholderTextColor="#6b7280"
                keyboardType="email-address"
                autoCapitalize="none"
                className="input"
              />
            </View>
  
            {/* PHONE */}
            <View className="mb-4">
              <Text className="input-label">
                Số điện thoại
              </Text>
  
              <TextInput
                value={phone}
                onChangeText={setPhone}
                placeholder="+84901234567"
                placeholderTextColor="#6b7280"
                keyboardType="phone-pad"
                className="input"
              />
            </View>
  
            {/* CCCD */}
            <View className="mb-4">
              <Text className="input-label">
                CCCD
              </Text>
  
              <TextInput
                value={cccd}
                onChangeText={setCccd}
                placeholder="079xxxxxxxx"
                placeholderTextColor="#6b7280"
                keyboardType="number-pad"
                className="input"
              />
            </View>
  
            {/* PASSWORD */}
            <View className="mb-2">
              <Text className="input-label">
                Mật khẩu
              </Text>
  
              <View className="relative">
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="••••••••"
                  placeholderTextColor="#6b7280"
                  secureTextEntry={!showPassword}
                  className="input pr-16"
                />
  
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-0 h-full justify-center"
                >
                  <Text className="text-sm font-sans-semibold text-muted-foreground">
                    {showPassword ? 'Ẩn' : 'Hiện'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
  
            {/* SIGN UP BUTTON */}
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={onSignUp}
              disabled={loading}
              className="mt-6 rounded-2xl bg-primary p-4"
            >
              <Text className="text-center text-base font-sans-bold text-white">
                {loading ? 'Đang xử lý...' : 'Tạo tài khoản'}
              </Text>
            </TouchableOpacity>
  
            {/* LOGIN LINK */}
            <View className="mt-6 flex-row justify-center">
              <Text className="text-muted-foreground">
                Đã có tài khoản?{' '}
              </Text>
  
              <Link href="/sign-in" asChild>
                <TouchableOpacity>
                  <Text className="font-sans-bold text-primary">
                    Đăng nhập
                  </Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}