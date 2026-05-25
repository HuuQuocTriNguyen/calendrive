import "@/global.css";

import { api } from "@/services/api";

import { useAuth } from "@clerk/clerk-expo";

import { styled } from "nativewind";

import { useEffect, useMemo, useState } from "react";

import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

type LessonStatus =
  | "confirmed"
  | "pending"
  | "completed"
  | "cancelled";

interface Lesson {
  _id: string;

  title: string;

  time: string;

  day: string;

  teacher?: string;

  student?: string;

  vehicle: string;

  location: string;

  status: LessonStatus;
}

const getStatusStyle = (
  status: LessonStatus
) => {
  switch (status) {
    case "confirmed":
      return "bg-success/15";

    case "pending":
      return "bg-yellow-100";

    case "completed":
      return "bg-blue-100";

    case "cancelled":
      return "bg-destructive/10";

    default:
      return "bg-muted";
  }
};

const getStatusText = (
  status: LessonStatus
) => {
  switch (status) {
    case "confirmed":
      return "Đã xác nhận";

    case "pending":
      return "Đang chờ";

    case "completed":
      return "Hoàn thành";

    case "cancelled":
      return "Đã hủy";

    default:
      return "Đã xác nhận";
  }
};

const Booking = () => {
  const { getToken } = useAuth();

  const [loading, setLoading] =
    useState(true);

  const [user, setUser] =
    useState<any>(null);

  const [lessons, setLessons] =
    useState<Lesson[]>([]);

  const [activeFilter, setActiveFilter] =
    useState("all");

  const role =
    user?.role || "student";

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

      const lessonsResponse =
        await api.get("/lessons", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

      setLessons(lessonsResponse.data);
    } catch (error) {
      console.log(
        "BOOKING ERROR:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     FILTER LESSONS
  ========================= */

  const filteredLessons = useMemo(() => {
    if (activeFilter === "completed") {
      return lessons.filter(
        (lesson) =>
          lesson.status === "completed"
      );
    }

    if (activeFilter === "today") {
      return lessons.filter(
        (lesson) =>
          lesson.day === "Hôm nay"
      );
    }

    return lessons;
  }, [lessons, activeFilter]);

  /* =========================
     GROUP BY DAY
  ========================= */

  const groupedLessons =
    filteredLessons.reduce(
      (
        acc: any,
        lesson: Lesson
      ) => {
        if (!acc[lesson.day]) {
          acc[lesson.day] = [];
        }

        acc[lesson.day].push(lesson);

        return acc;
      },
      {}
    );

  /* =========================
     LOADING
  ========================= */

  if (loading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator
          size="large"
          color="#081126"
        />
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
        showsVerticalScrollIndicator={
          false
        }
      >
        {/* =========================
            HEADER
        ========================= */}

        <View className="mb-6">
          <Text className="text-3xl font-sans-extrabold text-primary">
            {role === "student"
              ? "Lịch học"
              : "Lịch dạy"}
          </Text>

          <Text className="mt-1 text-base font-sans-medium text-muted-foreground">
            {role === "student"
              ? "Theo dõi các buổi học sắp tới"
              : "Quản lý lịch dạy của bạn"}
          </Text>
        </View>

        {/* =========================
            FILTERS
        ========================= */}

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={
            false
          }
          className="mb-6"
        >
          <View className="flex-row gap-3">
            {[
              {
                key: "all",
                label: "Tất cả",
              },

              {
                key: "today",
                label: "Hôm nay",
              },

              {
                key: "completed",
                label: "Hoàn thành",
              },
            ].map((filter) => {
              const isActive =
                activeFilter ===
                filter.key;

              return (
                <TouchableOpacity
                  key={filter.key}
                  activeOpacity={0.8}
                  onPress={() =>
                    setActiveFilter(
                      filter.key
                    )
                  }
                  className={`rounded-full px-5 py-3 ${
                    isActive
                      ? "bg-primary"
                      : "border border-border bg-card"
                  }`}
                >
                  <Text
                    className={`font-sans-semibold ${
                      isActive
                        ? "text-background"
                        : "text-primary"
                    }`}
                  >
                    {filter.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>

        {/* =========================
            LESSON GROUPS
        ========================= */}

        <View className="gap-6">
          {Object.entries(
            groupedLessons
          ).map(
            ([day, lessons]: any) => (
              <View key={day}>
                {/* DAY TITLE */}

                <Text className="mb-4 text-xl font-sans-bold text-primary">
                  {day}
                </Text>

                {/* LESSONS */}

                <View className="gap-4">
                  {lessons.map(
                    (
                      lesson: Lesson
                    ) => (
                      <TouchableOpacity
                        key={
                          lesson._id
                        }
                        activeOpacity={
                          0.9
                        }
                        className="rounded-3xl bg-card p-5"
                      >
                        {/* TOP ROW */}

                        <View className="mb-4 flex-row items-start justify-between">
                          <View className="flex-1">
                            <Text className="text-2xl font-sans-extrabold text-primary">
                              {
                                lesson.time
                              }
                            </Text>

                            <Text className="mt-2 text-lg font-sans-bold text-primary">
                              {
                                lesson.title
                              }
                            </Text>
                          </View>

                          <View
                            className={`rounded-full px-3 py-2 ${getStatusStyle(
                              lesson.status
                            )}`}
                          >
                            <Text className="text-xs font-sans-bold text-primary">
                              {getStatusText(
                                lesson.status
                              )}
                            </Text>
                          </View>
                        </View>

                        {/* DETAILS */}

                        <View className="gap-3">
                          {role ===
                          "student" ? (
                            <Text className="font-sans-medium text-primary">
                              👨‍🏫
                              Giáo
                              viên:{" "}
                              {
                                lesson.teacher
                              }
                            </Text>
                          ) : (
                            <Text className="font-sans-medium text-primary">
                              👨‍🎓
                              Học
                              viên:{" "}
                              {
                                lesson.student
                              }
                            </Text>
                          )}

                          <Text className="font-sans-medium text-primary">
                            🚗 Xe:{" "}
                            {
                              lesson.vehicle
                            }
                          </Text>

                          <Text className="font-sans-medium text-primary">
                            📍 Địa
                            điểm:{" "}
                            {
                              lesson.location
                            }
                          </Text>
                        </View>

                        {/* ACTIONS */}

                        <View className="mt-5 flex-row gap-3">
                          <TouchableOpacity className="flex-1 items-center rounded-2xl bg-primary py-4">
                            <Text className="font-sans-bold text-background">
                              {role ===
                              "student"
                                ? "Xem chi tiết"
                                : "Bắt đầu"}
                            </Text>
                          </TouchableOpacity>

                          {role ===
                            "teacher" && (
                            <TouchableOpacity className="flex-1 items-center rounded-2xl border border-border bg-background py-4">
                              <Text className="font-sans-bold text-primary">
                                Hoàn
                                thành
                              </Text>
                            </TouchableOpacity>
                          )}
                        </View>
                      </TouchableOpacity>
                    )
                  )}
                </View>
              </View>
            )
          )}
        </View>

        {/* =========================
            EMPTY STATE
        ========================= */}

        {lessons.length === 0 && (
          <View className="mt-20 items-center">
            <Text className="text-lg font-sans-semibold text-muted-foreground">
              Không có lịch học
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Booking;