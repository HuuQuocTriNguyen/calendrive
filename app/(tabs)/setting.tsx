import images from "@/constants/images";
import { useClerk } from "@clerk/clerk-expo";
import { styled } from "nativewind";
import {
    Image,
    ScrollView,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
const SafeAreaView = styled(RNSafeAreaView);

const role: "student" | "teacher" = "student";


const SettingRow = ({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      className="flex-row items-center justify-between rounded-2xl bg-card p-4 shadow-sm"
    >
      <View className="flex-1">
        <Text className="text-base font-sans-semibold text-primary">
          {title}
        </Text>

        {subtitle && (
          <Text className="mt-1 text-sm font-sans-medium text-muted-foreground">
            {subtitle}
          </Text>
        )}
      </View>

      <Text className="text-xl text-muted-foreground">›</Text>
    </TouchableOpacity>
  );
};

const Setting = () => {
    const { signOut } = useClerk();

    return (
        <SafeAreaView className="screen">
        <ScrollView
            contentContainerStyle={{
            padding: 20,
            paddingBottom: 40,
            }}
            showsVerticalScrollIndicator={false}
        >
            {/* HEADER */}
            <View className="home-header">
            <View>
                <Text className="text-3xl font-sans-extrabold text-primary">
                Hồ sơ
                </Text>

                <Text className="mt-1 text-base font-sans-medium text-muted-foreground">
                Quản lý tài khoản và ứng dụng
                </Text>
            </View>
            </View>

            {/* PROFILE CARD */}
            <View className="lesson-card mb-6">
            <View className="items-center">
                <Image
                source={images.avatar}
                className="mb-4 size-24 rounded-full"
                />

                <Text className="text-2xl font-sans-extrabold text-primary">
                {role === "student"
                    ? "Trí Nguyễn"
                    : "Nguyễn Minh"}
                </Text>

                <Text className="mt-1 text-base font-sans-medium text-muted-foreground">
                {role === "student"
                    ? "Học viên B2"
                    : "Giáo viên"}
                </Text>
            </View>

            {/* STUDENT INFO */}
            {role === "student" ? (
                <View className="mt-6 gap-4">
                <View className="rounded-2xl bg-muted p-4">
                    <Text className="text-sm font-sans-medium text-muted-foreground">
                    Giáo viên phụ trách
                    </Text>

                    <Text className="mt-1 text-lg font-sans-bold text-primary">
                    Nguyễn Minh
                    </Text>
                </View>

                <View className="rounded-2xl bg-muted p-4">
                    <View className="mb-3 flex-row items-end gap-2">
                    <Text className="text-4xl font-sans-extrabold text-primary">
                        60%
                    </Text>

                    <Text className="mb-1 text-sm font-sans-medium text-muted-foreground">
                        hoàn thành
                    </Text>
                    </View>

                    <View className="progress-track">
                    <View
                        className="progress-fill"
                        style={{ width: "60%" }}
                    />
                    </View>

                    <Text className="mt-3 text-sm font-sans-medium text-muted-foreground">
                    12 / 20 buổi hoàn thành
                    </Text>
                </View>
                </View>
            ) : (
                /* TEACHER INFO */
                <View className="mt-6 gap-4">
                <View className="rounded-2xl bg-muted p-4">
                    <Text className="text-sm font-sans-medium text-muted-foreground">
                    Xe được phân công
                    </Text>

                    <Text className="mt-1 text-lg font-sans-bold text-primary">
                    Toyota Vios 51A-12345
                    </Text>
                </View>

                <View className="stats-row rounded-2xl bg-muted p-4">
                    <View className="stats-item">
                    <Text className="stats-number">4</Text>

                    <Text className="stats-label">
                        Buổi dạy
                    </Text>
                    </View>

                    <View className="stats-item">
                    <Text className="stats-number">12</Text>

                    <Text className="stats-label">
                        Học viên
                    </Text>
                    </View>

                    <View className="stats-item">
                    <Text className="stats-number">1</Text>

                    <Text className="stats-label">
                        Xe
                    </Text>
                    </View>
                </View>
                </View>
            )}
            </View>

            {/* ACCOUNT SECTION */}
            <View className="section">
            <Text className="section-title">
                Tài khoản
            </Text>

            <View className="gap-3">
                <SettingRow
                title="Thông tin cá nhân"
                subtitle="Cập nhật hồ sơ cá nhân"
                />

                <SettingRow
                title="Đổi mật khẩu"
                subtitle="Bảo mật tài khoản"
                />

                <SettingRow
                title="Thông báo"
                subtitle="Quản lý thông báo ứng dụng"
                />
            </View>
            </View>

            {/* APP SETTINGS */}
            <View className="section">
            <Text className="section-title">
                Ứng dụng
            </Text>

            <View className="gap-3">
                {/* DARK MODE */}
                <View className="flex-row items-center justify-between rounded-2xl bg-card p-4 shadow-sm">
                <View>
                    <Text className="text-base font-sans-semibold text-primary">
                    Chế độ tối
                    </Text>

                    <Text className="mt-1 text-sm font-sans-medium text-muted-foreground">
                    Giao diện tối cho ứng dụng
                    </Text>
                </View>

                <Switch value={false} />
                </View>

                {/* LANGUAGE */}
                <SettingRow
                title="Ngôn ngữ"
                subtitle="Tiếng Việt"
                />
            </View>
            </View>

            {/* SUPPORT */}
            <View className="section">
            <Text className="section-title">
                Hỗ trợ
            </Text>

            <View className="gap-3">
                <SettingRow
                    title="Liên hệ trung tâm"
                    subtitle="Hỗ trợ và tư vấn"
                />

                <SettingRow
                    title="Báo lỗi"
                    subtitle="Gửi phản hồi về ứng dụng"
                />

                <SettingRow
                    title="Điều khoản sử dụng"
                    subtitle="Thông tin pháp lý"
                />
            </View>
            </View>

            {/* LOGOUT */}
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => signOut()}
                className="mt-2 items-center rounded-3xl bg-destructive py-5"
            >
            <Text className="text-base font-sans-bold text-white">
                Đăng xuất
            </Text>
            </TouchableOpacity>
        </ScrollView>
        </SafeAreaView>
    );
};

export default Setting;