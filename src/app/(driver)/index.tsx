/// <reference types="nativewind/types" />
import api from "@/services/api";
import { useAuthStore } from "@/stores/authStore";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    SafeAreaView,
    ScrollView,
    StatusBar,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function DriverDashboardScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [isReady, setIsReady] = useState(true);
  const [schedule, setSchedule] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api.get("/driver/schedule")
      .then((res) => setSchedule(res.data.data))
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, []);

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "-";
    const clean = dateStr.includes("T") ? dateStr.split("T")[0] : dateStr;
    const date = new Date(clean + "T00:00:00");
    if (isNaN(date.getTime())) return dateStr;
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-[#0D3B66]">
      <StatusBar barStyle="light-content" backgroundColor="#0D3B66" />
      <View className="flex-1 bg-[#F8FAFC]">
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 40 }}
          bounces={false}
        >
          {/* HEADER */}
          <View className="bg-[#0D3B66] px-6 pt-10 pb-32 rounded-b-[40px]">
            <View className="flex-row justify-between items-center mb-8">
              <View className="flex-row items-center">
                <Text className="text-xl font-black text-white tracking-tighter">
                  <Text className="text-[#0CA789]">✦ Jalan</Text>Ku
                </Text>
                <Text className="text-[10px] font-bold text-gray-300 ml-2 mt-1 uppercase tracking-widest">
                  Driver
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => router.push("/profil")}
                className="w-10 h-10 bg-white/10 rounded-full justify-center items-center border border-white/20"
              >
                <Feather name="user" size={18} color="white" />
              </TouchableOpacity>
            </View>

            <Text className="text-2xl font-bold text-white mb-1">
              Selamat datang, {user?.name?.split(" ")[0] ?? "Driver"}
            </Text>
            <Text className="text-sm text-gray-300">
              Siap untuk perjalanan hari ini?
            </Text>
          </View>

          {/* KONTEN UTAMA */}
          <View className="px-6 -mt-20">

            {/* KARTU STATUS */}
            <View className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 mb-6 flex-row justify-between items-center">
              <View className="flex-1 pr-4">
                <Text className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                  Status Anda
                </Text>
                <Text className="text-lg font-bold text-[#1e293b] mb-1">
                  {isReady ? "Siap bertugas" : "Sedang istirahat"}
                </Text>
                <Text className="text-[11px] text-gray-500">
                  Anda dapat menerima tugas perjalanan
                </Text>
              </View>
              <Switch
                value={isReady}
                onValueChange={setIsReady}
                trackColor={{ false: "#e2e8f0", true: "#0CA789" }}
                thumbColor="#ffffff"
                ios_backgroundColor="#e2e8f0"
              />
            </View>

            {/* JADWAL HARI INI */}
            <View className="flex-row justify-between items-end mb-4">
              <Text className="text-base font-bold text-[#1e293b]">
                Jadwal Hari Ini
              </Text>
              {schedule && (
                <Text className="text-xs text-gray-400">
                  {schedule.passenger_count} penumpang
                </Text>
              )}
            </View>

            {isLoading ? (
              <View className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-6 items-center">
                <ActivityIndicator size="large" color="#0CA789" />
                <Text className="text-gray-400 text-sm mt-3">Memuat jadwal...</Text>
              </View>
            ) : !schedule ? (
              <View className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-6 items-center">
                <Ionicons name="calendar-outline" size={40} color="#E5E7EB" />
                <Text className="text-gray-400 font-bold mt-3">
                  Tidak ada jadwal hari ini
                </Text>
              </View>
            ) : (
              <View className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 mb-6">
                <View className="flex-row justify-between items-center mb-4">
                  <Text className="text-xs text-gray-500">Jadwal Aktif</Text>
                  <View className="bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100">
                    <Text className="text-[10px] font-bold text-amber-600">
                      Segera berangkat
                    </Text>
                  </View>
                </View>

                <View className="flex-row items-center mb-4">
                  <Text className="text-xl font-bold text-[#1e293b]">
                    {schedule.origin}
                  </Text>
                  <Ionicons
                    name="arrow-forward"
                    size={18}
                    color="#0CA789"
                    style={{ marginHorizontal: 12 }}
                  />
                  <Text className="text-xl font-bold text-[#1e293b]">
                    {schedule.destination}
                  </Text>
                </View>

                <View className="flex-row items-center mb-2">
                  <Ionicons name="time-outline" size={14} color="#64748b" />
                  <Text className="text-xs text-gray-500 ml-1.5 mr-4">
                    {schedule.departure_time?.substring(0, 5)} WIB
                  </Text>
                  <Ionicons name="bus-outline" size={14} color="#64748b" />
                  <Text className="text-xs text-gray-500 ml-1.5">
                    {schedule.vehicle_brand} - {schedule.vehicle_capacity} kursi
                  </Text>
                </View>

                <View className="flex-row items-center mb-6">
                  <Ionicons name="person-outline" size={14} color="#64748b" />
                  <Text className="text-xs text-gray-500 ml-1.5">
                    {schedule.passenger_count} penumpang
                  </Text>
                </View>

                <View className="flex-row justify-between mb-2">
                  <Text className="text-xs text-gray-400">ID Jadwal</Text>
                  <Text className="text-xs font-bold text-[#1e293b]">
                    #{schedule.id}
                  </Text>
                </View>
                <View className="flex-row justify-between mb-6">
                  <Text className="text-xs text-gray-400">Tanggal</Text>
                  <Text className="text-xs font-bold text-[#1e293b]">
                    {formatDate(schedule.departure_date)}
                  </Text>
                </View>

                <TouchableOpacity
                  onPress={() => router.push({
                    pathname: "/perjalanan",
                  } as any)}
                  className="w-full bg-[#0CA789] py-3.5 rounded-xl items-center"
                >
                  <Text className="text-white text-sm font-bold">
                    Lihat Detail Perjalanan
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            {/* STATISTIK */}
            <View className="flex-row justify-between mb-8">
              <View className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 flex-1 mr-2 flex-row items-center">
                <View className="bg-[#0CA789]/10 w-10 h-10 rounded-2xl justify-center items-center mr-3">
                  <Ionicons name="person" size={18} color="#0CA789" />
                </View>
                <View>
                  <Text className="text-xl font-black text-[#1e293b]">
                    {schedule?.passenger_count ?? "-"}
                  </Text>
                  <Text className="text-[10px] text-gray-500 font-medium">
                    Penumpang
                  </Text>
                </View>
              </View>

              <View className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 flex-1 ml-2 flex-row items-center">
                <View className="bg-[#0CA789]/10 w-10 h-10 rounded-2xl justify-center items-center mr-3">
                  <Ionicons name="cube" size={18} color="#0CA789" />
                </View>
                <View>
                  <Text className="text-xl font-black text-[#1e293b]">
                    {schedule?.vehicle_capacity ?? "-"}
                  </Text>
                  <Text className="text-[10px] text-gray-500 font-medium">
                    Kapasitas kursi
                  </Text>
                </View>
              </View>
            </View>

          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
