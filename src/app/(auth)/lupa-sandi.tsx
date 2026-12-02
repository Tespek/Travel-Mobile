/// <reference types="nativewind/types" />
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import api from "@/services/api";

export default function LupaSandiScreen() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleKirim = async () => {
    if (!email.trim()) {
      Alert.alert("Peringatan", "Masukkan email kamu terlebih dahulu.");
      return;
    }

    setIsLoading(true);
    try {
      await api.post("/forgot-password", { email: email.trim() });
      setIsSent(true);
    } catch (error: any) {
      const message =
        error?.response?.data?.message ??
        "Email tidak ditemukan atau terjadi kesalahan.";
      Alert.alert("Gagal", message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-[#F1F5F9]">
      <View className="absolute top-0 left-0 right-0 h-[300px] bg-[#0D3B66] rounded-b-[40px]" />
      <StatusBar barStyle="light-content" />

      <SafeAreaView className="flex-1">
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1"
        >
          <ScrollView
            contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }}
            keyboardShouldPersistTaps="handled"
          >
            {/* HEADER */}
            <View className="flex-row items-center justify-between px-6 mt-4 mb-8">
              <TouchableOpacity
                onPress={() => router.back()}
                className="w-10 h-10 bg-white/20 rounded-full items-center justify-center"
              >
                <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
              </TouchableOpacity>
              <Text className="text-4xl font-extrabold text-white tracking-tighter">
                jalan<Text className="text-[#00B4D8]">ku.</Text>
              </Text>
              <View className="w-10 h-10" />
            </View>

            {/* JUDUL */}
            <View className="px-6 mb-6">
              <Text className="text-white/80 text-xs font-bold uppercase tracking-widest mb-2">
                Reset Password
              </Text>
              <Text className="text-4xl font-extrabold text-white mb-2 tracking-tight">
                Lupa kata sandi?
              </Text>
              <Text className="text-white/70 text-sm leading-relaxed">
                Masukkan email akunmu. Kami akan mengirimkan link untuk mereset kata sandi.
              </Text>
            </View>

            {/* KARTU FORM */}
            <View className="bg-white rounded-[32px] mx-5 p-6 shadow-xl shadow-black/10">
              {!isSent ? (
                <>
                  <View className="mb-6">
                    <Text className="text-gray-500 font-bold text-xs mb-2 ml-1 uppercase tracking-wider">
                      Email
                    </Text>
                    <View className="flex-row items-center bg-[#F8FAFC] border border-gray-100 rounded-2xl px-4 py-4">
                      <Ionicons name="mail" size={20} color="#9CA3AF" />
                      <TextInput
                        className="flex-1 text-base text-[#0D3B66] ml-3 font-medium"
                        placeholder="email@kamu.com"
                        placeholderTextColor="#CBD5E1"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                      />
                    </View>
                  </View>

                  <TouchableOpacity
                    onPress={handleKirim}
                    disabled={isLoading}
                    className="bg-[#0D3B66] rounded-2xl py-4 items-center shadow-lg shadow-blue-900/30 mb-4"
                  >
                    <Text className="text-white font-bold text-lg">
                      {isLoading ? "Mengirim..." : "Kirim Link Reset"}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => router.back()} className="items-center">
                    <Text className="text-gray-400 text-sm">
                      Kembali ke halaman login
                    </Text>
                  </TouchableOpacity>
                </>
              ) : (
                /* Tampilan setelah email terkirim */
                <View className="items-center py-4">
                  <View className="w-16 h-16 bg-emerald-100 rounded-full items-center justify-center mb-4">
                    <Ionicons name="mail-outline" size={32} color="#10B981" />
                  </View>
                  <Text className="text-xl font-extrabold text-[#0D3B66] mb-2 text-center">
                    Email terkirim!
                  </Text>
                  <Text className="text-gray-500 text-sm text-center leading-relaxed mb-6">
                    Cek inbox email <Text className="font-bold text-[#0D3B66]">{email}</Text> dan klik link yang kami kirimkan untuk mereset kata sandimu.
                  </Text>
                  <Text className="text-gray-400 text-xs text-center mb-6">
                    Tidak menerima email? Cek folder spam atau coba lagi.
                  </Text>
                  <TouchableOpacity
                    onPress={() => setIsSent(false)}
                    className="mb-3"
                  >
                    <Text className="text-[#00B4D8] font-bold text-sm">
                      Kirim ulang
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => router.back()}>
                    <Text className="text-gray-400 text-sm">
                      Kembali ke login
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}
