/// <reference types="nativewind/types" />
import api from "@/services/api";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Linking,
    SafeAreaView,
    ScrollView,
    StatusBar,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function RutePenjemputanScreen() {
  const router = useRouter();
  const { schedule_id } = useLocalSearchParams<{ schedule_id?: string }>();

  const [passengers, setPassengers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Kalau tidak ada schedule_id dari params, ambil dari jadwal hari ini
    const fetchData = async () => {
      try {
        let schedId = schedule_id;
        if (!schedId) {
          const res = await api.get("/driver/schedule");
          schedId = res.data.data?.id;
        }
        if (schedId) {
          const res = await api.get(`/driver/schedule/${schedId}/passengers`);
          const data = res.data.data ?? [];
          // Filter hanya yang door_to_door (punya alamat jemput)
          setPassengers(data.filter((p: any) => p.pickup_address));
        }
      } catch {
        Alert.alert("Error", "Gagal memuat data penjemputan.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [schedule_id]);

  const handleNavigasi = (lat: number, lng: number, name: string) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`;
    Linking.openURL(url).catch(() =>
      Alert.alert("Gagal", "Tidak dapat membuka Google Maps.")
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-[#0D3B66]">
      <StatusBar barStyle="light-content" />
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
                  Driver
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => router.back()}
                className="w-10 h-10 bg-white/10 rounded-full justify-center items-center border border-white/20"
              >
                <Ionicons name="arrow-back" size={20} color="white" />
              </TouchableOpacity>
            </View>
            <Text className="text-2xl font-bold text-white mb-1">
              Rute & Penjemputan
            </Text>
            <Text className="text-sm text-gray-300">
              Daftar penumpang yang perlu dijemput
            </Text>
          </View>

          {/* KONTEN */}
          <View className="px-6 mt-6">
            <Text className="text-lg font-bold text-[#1e293b] mb-1">
              Titik Jemput Penumpang
            </Text>
            <Text className="text-xs text-gray-500 mb-4">
              Tap navigasi untuk membuka Google Maps ke lokasi penumpang.
            </Text>

            {isLoading ? (
              <View className="items-center py-10">
                <ActivityIndicator size="large" color="#0CA789" />
                <Text className="text-gray-400 text-sm mt-3">Memuat data...</Text>
              </View>
            ) : passengers.length === 0 ? (
              <View className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 items-center mb-6">
                <Ionicons name="location-outline" size={40} color="#E5E7EB" />
                <Text className="text-gray-400 font-bold mt-3 text-center">
                  Tidak ada penumpang dengan lokasi jemput
                </Text>
                <Text className="text-gray-300 text-xs mt-1 text-center">
                  Semua penumpang naik dari terminal
                </Text>
              </View>
            ) : (
              passengers.map((p, index) => (
                <View
                  key={p.id}
                  className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 mb-3"
                >
                  <View className="flex-row items-center mb-3">
                    <View className="w-10 h-10 bg-emerald-50 rounded-2xl justify-center items-center mr-3">
                      <Text className="text-[#0CA789] font-bold text-base">{index + 1}</Text>
                    </View>
                    <View className="flex-1">
                      <Text className="text-sm font-bold text-[#1e293b]">
                        {p.passenger_name}
                      </Text>
                      <Text className="text-xs text-gray-400 mt-0.5">
                        Kursi {p.seat_number}
                        {p.passenger_phone ? ` • ${p.passenger_phone}` : ""}
                      </Text>
                    </View>
                    <View className={`px-2 py-1 rounded-full ${p.pickup_status === "picked_up" ? "bg-green-50" : "bg-amber-50"}`}>
                      <Text className={`text-[10px] font-bold ${p.pickup_status === "picked_up" ? "text-green-600" : "text-amber-600"}`}>
                        {p.pickup_status === "picked_up" ? "Sudah naik" : "Belum naik"}
                      </Text>
                    </View>
                  </View>

                  <View className="flex-row items-start mb-3">
                    <Ionicons name="location" size={14} color="#EF4444" className="mt-0.5" />
                    <Text className="text-xs text-gray-600 ml-1 flex-1">
                      {p.pickup_address ?? "Alamat tidak tersedia"}
                    </Text>
                  </View>

                  {p.pickup_latitude && p.pickup_longitude && (
                    <TouchableOpacity
                      onPress={() => handleNavigasi(p.pickup_latitude, p.pickup_longitude, p.passenger_name)}
                      className="flex-row items-center justify-center bg-[#0CA789] py-2.5 rounded-xl"
                    >
                      <Ionicons name="navigate" size={16} color="white" />
                      <Text className="text-white text-xs font-bold ml-2">
                        Navigasi ke Lokasi
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              ))
            )}

            {/* Tombol ke daftar penumpang */}
            <TouchableOpacity
              onPress={() => router.push({
                pathname: "/(driver)/penumpang",
                params: { schedule_id: schedule_id ?? "" },
              } as any)}
              className="w-full bg-[#0D3B66] py-4 rounded-2xl items-center shadow-sm mt-2"
            >
              <Text className="text-white text-sm font-bold">
                Lihat Semua Penumpang
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
