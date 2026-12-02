/// <reference types="nativewind/types" />
import api from "@/services/api";
import { Feather, Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function PerjalananScreen() {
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
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#0D3B66",
        paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
      }}
    >
      <StatusBar barStyle="light-content" />
      <View style={{ flex: 1, backgroundColor: "#F8FAFC" }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          bounces={false}
          contentContainerStyle={{ paddingBottom: 40 }}
        >
          {/* HEADER */}
          <View
            style={{
              backgroundColor: "#0D3B66",
              paddingHorizontal: 24,
              paddingTop: 40,
              paddingBottom: 32,
              borderBottomLeftRadius: 40,
              borderBottomRightRadius: 40,
            }}
          >
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Text style={{ fontSize: 20, fontWeight: "900", color: "white" }}>
                  <Text style={{ color: "#0CA789" }}>✦ Jalan</Text>Ku
                </Text>
                <Text style={{ fontSize: 10, fontWeight: "700", color: "#D1D5DB", marginLeft: 8, textTransform: "uppercase", letterSpacing: 2 }}>
                  Driver
                </Text>
              </View>
              <TouchableOpacity
                style={{ width: 40, height: 40, backgroundColor: "rgba(255,255,255,0.1)", borderRadius: 20, justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: "rgba(255,255,255,0.2)" }}
              >
                <Feather name="user" size={18} color="white" />
              </TouchableOpacity>
            </View>
            <Text style={{ fontSize: 24, fontWeight: "700", color: "white", marginBottom: 4 }}>Perjalanan</Text>
            <Text style={{ fontSize: 14, color: "#D1D5DB" }}>Jadwal dan detail perjalanan Anda</Text>
          </View>

          {/* KONTEN */}
          <View style={{ paddingHorizontal: 24, marginTop: 24 }}>
            <Text style={{ fontSize: 18, fontWeight: "700", color: "#1e293b", marginBottom: 4 }}>Jadwal Perjalanan</Text>
            <Text style={{ fontSize: 12, color: "#64748b", marginBottom: 24 }}>Perjalanan yang ditugaskan kepada Anda.</Text>

            {isLoading ? (
              <View style={{ alignItems: "center", paddingVertical: 40 }}>
                <ActivityIndicator size="large" color="#0CA789" />
                <Text style={{ color: "#9CA3AF", fontSize: 14, marginTop: 12 }}>Memuat jadwal...</Text>
              </View>
            ) : !schedule ? (
              <View style={{ backgroundColor: "white", borderRadius: 24, padding: 32, alignItems: "center", marginBottom: 16, borderWidth: 1, borderColor: "#F1F5F9" }}>
                <Ionicons name="calendar-outline" size={40} color="#E5E7EB" />
                <Text style={{ color: "#9CA3AF", fontWeight: "700", marginTop: 12 }}>Tidak ada jadwal hari ini</Text>
              </View>
            ) : (
              <View style={{ backgroundColor: "white", borderRadius: 24, padding: 20, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2, borderWidth: 1, borderColor: "#F1F5F9", marginBottom: 16 }}>
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                  <Text style={{ fontSize: 12, color: "#64748b" }}>Jadwal Hari Ini</Text>
                  <View style={{ backgroundColor: "#FFFBEB", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, borderWidth: 1, borderColor: "#FEF3C7" }}>
                    <Text style={{ fontSize: 10, fontWeight: "700", color: "#D97706" }}>Segera berangkat</Text>
                  </View>
                </View>

                <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 16 }}>
                  <Text style={{ fontSize: 20, fontWeight: "700", color: "#1e293b" }}>{schedule.origin}</Text>
                  <Ionicons name="arrow-forward" size={18} color="#0CA789" style={{ marginHorizontal: 12 }} />
                  <Text style={{ fontSize: 20, fontWeight: "700", color: "#1e293b" }}>{schedule.destination}</Text>
                </View>

                <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 8 }}>
                  <Ionicons name="time-outline" size={14} color="#64748b" />
                  <Text style={{ fontSize: 12, color: "#64748b", marginLeft: 6, marginRight: 16 }}>{schedule.departure_time?.substring(0, 5)} WIB</Text>
                  <Ionicons name="bus-outline" size={14} color="#64748b" />
                  <Text style={{ fontSize: 12, color: "#64748b", marginLeft: 6 }}>{schedule.vehicle_brand} - {schedule.vehicle_capacity} kursi</Text>
                </View>

                <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 24 }}>
                  <Ionicons name="person-outline" size={14} color="#64748b" />
                  <Text style={{ fontSize: 12, color: "#64748b", marginLeft: 6 }}>{schedule.passenger_count} penumpang</Text>
                </View>

                <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 8 }}>
                  <Text style={{ fontSize: 12, color: "#9CA3AF" }}>Tanggal</Text>
                  <Text style={{ fontSize: 12, fontWeight: "700", color: "#1e293b" }}>{formatDate(schedule.departure_date)}</Text>
                </View>
                <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 20 }}>
                  <Text style={{ fontSize: 12, color: "#9CA3AF" }}>ID Jadwal</Text>
                  <Text style={{ fontSize: 12, fontWeight: "700", color: "#1e293b" }}>#{schedule.id}</Text>
                </View>

                <TouchableOpacity
                  style={{ backgroundColor: "#0CA789", paddingVertical: 14, borderRadius: 12, alignItems: "center" }}
                  onPress={() => router.push({
                    pathname: "/(driver)/penumpang",
                    params: { schedule_id: schedule.id },
                  } as any)}
                >
                  <Text style={{ color: "white", fontSize: 14, fontWeight: "700" }}>Lihat Daftar Penumpang</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={{ backgroundColor: "white", paddingVertical: 14, borderRadius: 12, alignItems: "center", marginTop: 8, borderWidth: 1, borderColor: "#0CA789" }}
                  onPress={() => router.push("/detail-perjalanan" as any)}
                >
                  <Text style={{ color: "#0CA789", fontSize: 14, fontWeight: "700" }}>Mulai / Selesaikan Perjalanan</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* RIWAYAT */}
            <TouchableOpacity
              style={{ backgroundColor: "white", borderRadius: 24, padding: 20, flexDirection: "row", alignItems: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2, borderWidth: 1, borderColor: "#F1F5F9" }}
              onPress={() => router.push("/riwayat-perjalanan")}
            >
              <View style={{ backgroundColor: "#F8FAFC", width: 40, height: 40, borderRadius: 20, justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: "#F1F5F9", marginRight: 16 }}>
                <Ionicons name="time-outline" size={20} color="#1e293b" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, fontWeight: "700", color: "#1e293b", marginBottom: 4 }}>Riwayat perjalanan</Text>
                <Text style={{ fontSize: 12, color: "#9CA3AF" }}>Lihat perjalanan yang sudah selesai</Text>
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
