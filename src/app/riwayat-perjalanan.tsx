import api from "@/services/api";
import { useAuthStore } from "@/stores/authStore";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { getBookings } from "../services/bookingService";

export default function RiwayatPerjalananScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const isDriver = user?.role === "driver";

  const [bookings, setBookings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isDriver) {
      // Driver: ambil riwayat jadwal yang sudah selesai
      api.get("/driver/schedule/history")
        .then((res) => setBookings(res.data.data ?? []))
        .catch(() => {})
        .finally(() => setIsLoading(false));
    } else {
      // Customer: ambil booking yang pickup_status = completed
      getBookings()
        .then((data) => {
          const completed = data.filter((b) => b.pickup_status === "completed");
          setBookings(completed);
        })
        .catch(() => {})
        .finally(() => setIsLoading(false));
    }
  }, []);

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "-";
    const clean = dateStr.includes("T") ? dateStr.split("T")[0] : dateStr;
    const date = new Date(clean + "T00:00:00");
    if (isNaN(date.getTime())) return dateStr;
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatPrice = (amount: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);

  return (
    <SafeAreaView
      className="flex-1 bg-[#0D3B66]"
      style={{ paddingTop: Platform.OS === "android" ? 0 : 0 }}
    >

      <View className="flex-1 bg-[#F8FAFC]">
        <ScrollView
          showsVerticalScrollIndicator={false}
          bounces={false}
          contentContainerStyle={{ paddingBottom: 40 }}
        >
          {/* HEADER */}
          <View className="bg-[#0D3B66] px-6 pt-10 pb-8 rounded-b-[40px]">
            <View className="flex-row justify-between items-center mb-8">
              <View className="flex-row items-center">
                <Text className="text-xl font-black text-white tracking-tighter">
                  <Text className="text-[#0CA789]">✦ Jalan</Text>Ku
                </Text>
                <Text className="text-[10px] font-bold text-gray-300 ml-2 mt-1 uppercase tracking-widest">
                  {isDriver ? "Driver" : "Customer"}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => router.back()}
                className="w-10 h-10 bg-white/10 rounded-xl justify-center items-center border border-white/20"
              >
                <Ionicons name="arrow-back" size={20} color="white" />
              </TouchableOpacity>
            </View>
            <Text className="text-2xl font-bold text-white mb-1">
              Riwayat Perjalanan
            </Text>
            <Text className="text-sm text-gray-300">
              Ringkasan perjalanan yang telah selesai
            </Text>
          </View>

          {/* KONTEN */}
          <View className="px-6 mt-6">
            <Text className="text-lg font-bold text-[#1e293b] mb-4">
              Riwayat Perjalanan
            </Text>

            {isLoading ? (
              <View className="items-center py-10">
                <ActivityIndicator size="large" color="#0CA789" />
                <Text className="text-gray-400 text-sm mt-3">Memuat riwayat...</Text>
              </View>
            ) : bookings.length === 0 ? (
              <View className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 items-center">
                <Ionicons name="receipt-outline" size={50} color="#E5E7EB" />
                <Text className="text-gray-400 font-bold mt-3 text-center">
                  Belum ada riwayat perjalanan
                </Text>
                <Text className="text-gray-300 text-xs mt-1 text-center">
                  Perjalanan yang sudah selesai akan muncul di sini
                </Text>
              </View>
            ) : (
              bookings.map((item, index) => (
                <View
                  key={index}
                  className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 mb-4"
                >
                  <View className="flex-row justify-between items-center mb-4">
                    <Text className="text-xs text-gray-500 font-medium">
                      {isDriver
                        ? item.vehicle_brand ?? "-"
                        : item.booking_code}
                    </Text>
                    <View className="bg-green-100 px-3 py-1.5 rounded-full">
                      <Text className="text-[10px] font-bold text-green-600">
                        Selesai
                      </Text>
                    </View>
                  </View>

                  <View className="flex-row items-center mb-4">
                    <Text className="text-xl font-bold text-[#1e293b]">
                      {isDriver ? item.origin : item.schedule?.route?.origin ?? "-"}
                    </Text>
                    <Ionicons
                      name="arrow-forward"
                      size={18}
                      color="#0CA789"
                      style={{ marginHorizontal: 12 }}
                    />
                    <Text className="text-xl font-bold text-[#1e293b]">
                      {isDriver ? item.destination : item.schedule?.route?.destination ?? "-"}
                    </Text>
                  </View>

                  <View className="flex-row items-center flex-wrap gap-3">
                    <View className="flex-row items-center">
                      <Ionicons name="calendar-outline" size={14} color="#64748b" />
                      <Text className="text-xs text-gray-500 ml-1.5">
                        {formatDate(isDriver
                          ? item.departure_date
                          : item.schedule?.departure_date ?? "")}
                      </Text>
                    </View>
                    <View className="flex-row items-center">
                      <Ionicons name="time-outline" size={14} color="#64748b" />
                      <Text className="text-xs text-gray-500 ml-1.5">
                        {isDriver
                          ? item.departure_time?.substring(0, 5)
                          : item.schedule?.departure_time?.substring(0, 5)} WIB
                      </Text>
                    </View>
                    {!isDriver && (
                      <View className="flex-row items-center">
                        <Ionicons name="cash-outline" size={14} color="#64748b" />
                        <Text className="text-xs text-gray-500 ml-1.5">
                          {formatPrice(item.total_price)}
                        </Text>
                      </View>
                    )}
                    {isDriver && (
                      <View className="flex-row items-center">
                        <Ionicons name="person-outline" size={14} color="#64748b" />
                        <Text className="text-xs text-gray-500 ml-1.5">
                          {item.passenger_count} penumpang
                        </Text>
                      </View>
                    )}
                  </View>
                </View>
              ))
            )}

            <TouchableOpacity
              onPress={() => router.back()}
              className="w-full bg-white py-4 rounded-xl items-center border border-gray-100 shadow-sm mt-2"
            >
              <Text className="text-[#1e293b] text-sm font-bold">Kembali</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
