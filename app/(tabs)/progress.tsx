import "@/global.css";

import { api } from "@/sever/src/services/api";
import { useAuth } from "@clerk/clerk-expo";
import { styled } from "nativewind";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);
const Progress = () => {
  const { getToken } = useAuth();

  const [loading, setLoading] =
    useState(true);

  const [user, setUser] =
    useState<any>(null);

  const [progressData, setProgressData] =
    useState<any>(null);

  const [note, setNote] =
    useState("");

  const role =
    user?.role || "student";

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      const token = await getToken();

      /* USER */

      const userResponse = await api.get(
        "/users/me",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUser(userResponse.data);

      /* PROGRESS */

      const progressResponse =
        await api.get(
          "/lessons/progress",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

      setProgressData(
        progressResponse.data
      );
    } catch (error) {
      console.log(
        "PROGRESS ERROR:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     COMPLETE LESSON
  ========================= */

  const handleCompleteLesson =
    async () => {
      try {
        const token =
          await getToken();

        await api.patch(
          "/lessons/complete",
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        fetchData();
      } catch (error) {
        console.log(error);
      }
    };

  /* =========================
     SAVE NOTE
  ========================= */

  const handleSaveNote =
    async () => {
      if (!note.trim()) return;

      try {
        const token =
          await getToken();

        await api.post(
          "/lessons/note",
          {
            note,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setNote("");

        fetchData();
      } catch (error) {
        console.log(error);
      }
    };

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

  const progress =
    progressData?.progress || 0;

  const completedLessons =
    progressData?.completedLessons ||
    [];

  const remainingLessons =
    progressData?.remainingLessons ||
    [];

  const studentNotes =
    progressData?.notes || [];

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
              ? "Tiến độ"
              : "Ghi chú học viên"}
          </Text>

          <Text className="mt-1 text-base font-sans-medium text-muted-foreground">
            {role === "student"
              ? "Theo dõi quá trình học lái"
              : "Đánh giá và cập nhật học viên"}
          </Text>
        </View>

        {/* =========================
            STUDENT VERSION
        ========================= */}

        {role === "student" ? (
          <>
            {/* PROGRESS CARD */}

            <View className="mb-5 rounded-3xl bg-card p-5">
              <Text className="mb-4 text-lg font-sans-bold text-primary">
                Hoàn thành khóa học
              </Text>

              <View className="mb-4 flex-row items-end gap-2">
                <Text className="text-5xl font-sans-extrabold text-primary">
                  {progress}%
                </Text>

                <Text className="mb-1 font-sans-medium text-muted-foreground">
                  hoàn thành
                </Text>
              </View>

              <View className="h-3 w-full overflow-hidden rounded-full bg-muted">
                <View
                  className="h-full rounded-full bg-primary"
                  style={{
                    width: `${progress}%`,
                  }}
                />
              </View>

              <Text className="mt-3 font-sans-medium text-muted-foreground">
                {
                  completedLessons.length
                }{" "}
                /{" "}
                {completedLessons.length +
                  remainingLessons.length}{" "}
                buổi hoàn thành
              </Text>
            </View>

            {/* COMPLETED */}

            <View className="mb-6">
              <Text className="mb-4 text-xl font-sans-bold text-primary">
                Đã hoàn thành
              </Text>

              <View className="gap-3">
                {completedLessons.map(
                  (
                    lesson: string,
                    index: number
                  ) => (
                    <View
                      key={index}
                      className="rounded-2xl bg-card p-4"
                    >
                      <Text className="font-sans-semibold text-primary">
                        ✅ {lesson}
                      </Text>
                    </View>
                  )
                )}
              </View>
            </View>

            {/* REMAINING */}

            <View className="mb-6">
              <Text className="mb-4 text-xl font-sans-bold text-primary">
                Sắp tới
              </Text>

              <View className="gap-3">
                {remainingLessons.map(
                  (
                    lesson: string,
                    index: number
                  ) => (
                    <View
                      key={index}
                      className="rounded-2xl bg-card p-4"
                    >
                      <Text className="font-sans-semibold text-muted-foreground">
                        ⏳ {lesson}
                      </Text>
                    </View>
                  )
                )}
              </View>
            </View>

            {/* NOTES */}

            <View>
              <Text className="mb-4 text-xl font-sans-bold text-primary">
                Nhận xét giáo viên
              </Text>

              <View className="gap-3">
                {studentNotes.map(
                  (
                    note: string,
                    index: number
                  ) => (
                    <View
                      key={index}
                      className="rounded-2xl bg-card p-4"
                    >
                      <Text className="font-sans-medium text-primary">
                        📝 {note}
                      </Text>
                    </View>
                  )
                )}
              </View>
            </View>
          </>
        ) : (
          /* =========================
              TEACHER VERSION
          ========================= */

          <>
            {/* STUDENT CARD */}

            <View className="mb-5 rounded-3xl bg-card p-5">
              <Text className="text-sm font-sans-medium text-muted-foreground">
                Học viên hiện tại
              </Text>

              <Text className="mt-2 text-2xl font-sans-bold text-primary">
                {
                  progressData?.studentName
                }
              </Text>

              <View className="mt-4 gap-2">
                <Text className="font-sans-medium text-primary">
                  🚗{" "}
                  {
                    progressData?.licenseType
                  }
                </Text>

                <Text className="font-sans-medium text-primary">
                  📈{" "}
                  {
                    completedLessons.length
                  }{" "}
                  /{" "}
                  {completedLessons.length +
                    remainingLessons.length}{" "}
                  buổi hoàn thành
                </Text>
              </View>
            </View>

            {/* COMPLETE BUTTON */}

            <View className="mb-6">
              <Text className="mb-4 text-xl font-sans-bold text-primary">
                Hoàn thành buổi học
              </Text>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={
                  handleCompleteLesson
                }
                className="items-center rounded-2xl bg-primary py-4"
              >
                <Text className="font-sans-bold text-background">
                  Đánh dấu hoàn thành
                </Text>
              </TouchableOpacity>
            </View>

            {/* ADD NOTE */}

            <View className="mb-6">
              <Text className="mb-4 text-xl font-sans-bold text-primary">
                Ghi chú giáo viên
              </Text>

              <View className="gap-4">
                <TextInput
                  multiline
                  value={note}
                  onChangeText={setNote}
                  placeholder="Nhập nhận xét về học viên..."
                  placeholderTextColor="#6b7280"
                  textAlignVertical="top"
                  className="min-h-[140px] rounded-3xl border border-border bg-card p-5 text-base font-sans-medium text-primary"
                />

                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={
                    handleSaveNote
                  }
                  className="items-center rounded-2xl bg-primary py-4"
                >
                  <Text className="font-sans-bold text-background">
                    Lưu ghi chú
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* PREVIOUS NOTES */}

            <View>
              <Text className="mb-4 text-xl font-sans-bold text-primary">
                Ghi chú trước đó
              </Text>

              <View className="gap-3">
                {studentNotes.map(
                  (
                    note: string,
                    index: number
                  ) => (
                    <View
                      key={index}
                      className="rounded-2xl bg-card p-4"
                    >
                      <Text className="font-sans-medium text-primary">
                        📝 {note}
                      </Text>
                    </View>
                  )
                )}
              </View>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Progress;