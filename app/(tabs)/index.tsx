import "@/global.css";

import { api } from "@/sever/src/services/api";
import { useAuth } from "@clerk/clerk-expo";
import { styled } from "nativewind";
import { useEffect, useState } from "react";

import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

export default function HomeScreen() {
  const { getToken } = useAuth();

  const [loading, setLoading] = useState(true);

  const [user, setUser] = useState<any>(null);

  const [upcomingLessons, setUpcomingLessons] = useState<any[]>([]);

  const role = user?.role || "student";

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      const token = await getToken();

      /* =========================
         FETCH USER
      ========================= */

      const userResponse = await api.get(
        "/users/me",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUser(userResponse.data);

      /* =========================
         FETCH LESSONS
      ========================= */

      const lessonsResponse = await api.get(
        "/lessons/upcoming",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUpcomingLessons(lessonsResponse.data);
    } catch (error) {
      console.log("HOME ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     LOADING
  ========================= */

  if (loading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator size="large" color="#081126" />
      </SafeAreaView>
    );
  }

  /* =========================
     EMPTY USER
  ========================= */

  if (!user) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-background px-5">
        <Text className="text-center text-lg font-sans-semibold text-primary">
          Không thể tải dữ liệu người dùng
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView
        contentContainerStyle={{
          padding: 20,
          paddingBottom: 40,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* =========================
            HEADER
        ========================= */}

        <View className="mb-6 flex-row items-center justify-between">
          <View className="flex-row items-center gap-3">
            <Image
              source={{
                uri:
                  user?.avatar ||
                  "https://ui-avatars.com/api/?name=User",
              }}
              className="size-14 rounded-full"
            />

            <View>
              <Text className="text-sm font-sans-medium text-muted-foreground">
                Xin chào 👋
              </Text>

              <Text className="text-xl font-sans-bold text-primary">
                {user?.fullName}
              </Text>

              <Text className="text-sm font-sans-medium capitalize text-muted-foreground">
                {role === "student"
                  ? "Học viên"
                  : "Giáo viên"}
              </Text>
            </View>
          </View>
        </View>

        {/* =========================
            MAIN CARD
        ========================= */}

        <View className="mb-5 rounded-3xl bg-card p-5">
          <Text className="mb-2 text-sm font-sans-medium text-muted-foreground">
            {role === "student"
              ? "Buổi học tiếp theo"
              : "Buổi dạy tiếp theo"}
          </Text>

          {upcomingLessons.length > 0 ? (
            <>
              <Text className="mb-2 text-3xl font-sans-extrabold text-primary">
                {upcomingLessons[0]?.time}
              </Text>

              <Text className="mb-4 text-lg font-sans-bold text-primary">
                {upcomingLessons[0]?.title}
              </Text>

              <View className="gap-2">
                {role === "student" ? (
                  <>
                    <Text className="font-sans-medium text-primary">
                      👨‍🏫 Giáo viên:{" "}
                      {upcomingLessons[0]?.teacher}
                    </Text>

                    <Text className="font-sans-medium text-primary">
                      🚗 Xe:{" "}
                      {upcomingLessons[0]?.vehicle}
                    </Text>

                    <Text className="font-sans-medium text-primary">
                      📍 Địa điểm:{" "}
                      {upcomingLessons[0]?.location}
                    </Text>
                  </>
                ) : (
                  <>
                    <Text className="font-sans-medium text-primary">
                      👨‍🎓 Học viên:{" "}
                      {upcomingLessons[0]?.student}
                    </Text>

                    <Text className="font-sans-medium text-primary">
                      🚗 Xe:{" "}
                      {upcomingLessons[0]?.vehicle}
                    </Text>
                  </>
                )}
              </View>

              <TouchableOpacity
                activeOpacity={0.8}
                className="mt-5 items-center rounded-2xl bg-primary py-4"
              >
                <Text className="font-sans-bold text-background">
                  {role === "student"
                    ? "Xem chi tiết"
                    : "Bắt đầu buổi học"}
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <Text className="font-sans-medium text-muted-foreground">
              Không có lịch học sắp tới
            </Text>
          )}
        </View>

        {/* =========================
            PROGRESS / STATS
        ========================= */}

        <View className="mb-5 rounded-3xl bg-card p-5">
          {role === "student" ? (
            <>
              <Text className="mb-4 text-lg font-sans-bold text-primary">
                Tiến độ khóa học
              </Text>

              <View className="mb-4 flex-row items-end gap-2">
                <Text className="text-4xl font-sans-extrabold text-primary">
                  {user?.trainingProgress || 0}%
                </Text>

                <Text className="mb-1 font-sans-medium text-muted-foreground">
                  hoàn thành
                </Text>
              </View>

              <View className="h-3 w-full overflow-hidden rounded-full bg-muted">
                <View
                  className="h-full rounded-full bg-primary"
                  style={{
                    width: `${user?.trainingProgress || 0}%`,
                  }}
                />
              </View>

              <Text className="mt-3 font-sans-medium text-muted-foreground">
                {user?.completedLessons || 0} /{" "}
                {user?.totalLessons || 0} buổi hoàn thành
              </Text>
            </>
          ) : (
            <>
              <Text className="mb-4 text-lg font-sans-bold text-primary">
                Hôm nay
              </Text>

              <View className="flex-row justify-between">
                <View>
                  <Text className="text-3xl font-sans-extrabold text-primary">
                    {user?.todayLessons || 0}
                  </Text>

                  <Text className="font-sans-medium text-muted-foreground">
                    Buổi dạy
                  </Text>
                </View>

                <View>
                  <Text className="text-3xl font-sans-extrabold text-primary">
                    {user?.studentsCount || 0}
                  </Text>

                  <Text className="font-sans-medium text-muted-foreground">
                    Học viên
                  </Text>
                </View>

                <View>
                  <Text className="text-3xl font-sans-extrabold text-primary">
                    {user?.vehiclesCount || 0}
                  </Text>

                  <Text className="font-sans-medium text-muted-foreground">
                    Xe
                  </Text>
                </View>
              </View>
            </>
          )}
        </View>

        {/* =========================
            UPCOMING LESSONS
        ========================= */}

        <View className="mb-5">
          <Text className="mb-4 text-lg font-sans-bold text-primary">
            {role === "student"
              ? "Buổi học sắp tới"
              : "Lịch dạy sắp tới"}
          </Text>

          <View className="gap-3">
            {upcomingLessons.map((lesson) => (
              <View
                key={lesson._id}
                className="rounded-2xl bg-card p-4"
              >
                <Text className="font-sans-bold text-primary">
                  {lesson.day} • {lesson.time}
                </Text>

                <Text className="mt-1 font-sans-medium text-muted-foreground">
                  {lesson.title}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* =========================
            NOTIFICATIONS
        ========================= */}

        <View>
          <Text className="mb-4 text-lg font-sans-bold text-primary">
            Thông báo
          </Text>

          <View className="gap-3">
            <View className="rounded-2xl bg-card p-4">
              <Text className="font-sans-medium text-primary">
                📅 Lịch học đã được cập nhật
              </Text>
            </View>

            <View className="rounded-2xl bg-card p-4">
              <Text className="font-sans-medium text-primary">
                🚗 Xe đã được thay đổi
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}