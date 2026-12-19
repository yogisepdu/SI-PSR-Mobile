import { Ionicons } from "@expo/vector-icons";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";

import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

import { Colors, Radius } from "../../src/constants/theme";
import { assignmentService } from "../../src/services/assignment.service";
import type {
  Assignment,
  AssignmentLand,
} from "../../src/types/assignment.types";

export default function AssignmentDetailScreen() {
  const router = useRouter();

  const { id } = useLocalSearchParams<{ id: string }>();

  const [assignment, setAssignment] = useState<Assignment | null>(null);
  const [selectedLandId, setSelectedLandId] = useState<number | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  // Mengambil detail penugasan dari Laravel.
  useEffect(() => {
    let isMounted = true;

    const loadDetail = async () => {
      try {
        setIsLoading(true);
        setErrorMessage("");

        const data = await assignmentService.getAssignment(Number(id));

        if (!isMounted) return;

        setAssignment(data);

        // Jika hanya ada satu lahan, pilih otomatis.
        if (data.lands?.length === 1) {
          setSelectedLandId(data.lands[0].id);
        } else {
          setSelectedLandId(null);
        }
      } catch (error: any) {
        if (!isMounted) return;

        console.error(
          "Assignment detail error:",
          error.response?.data || error.message,
        );

        setErrorMessage(
          error.response?.data?.message ||
            error.message ||
            "Gagal mengambil detail penugasan.",
        );
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    if (id) {
      loadDetail();
    }

    return () => {
      isMounted = false;
    };
  }, [id]);

  const formatArea = (value: number | string) => {
    const area = Number(value);

    if (!Number.isFinite(area)) return "0";

    return area.toLocaleString("id-ID", {
      maximumFractionDigits: 2,
    });
  };

  const selectedLand = assignment?.lands?.find(
    (land) => land.id === selectedLandId,
  );

  const handleStartActivity = () => {
    if (!assignment || !selectedLandId) return;

    router.push({
      pathname: "/assignment/execute/[id]",
      params: {
        id: String(assignment.id),
        landId: String(selectedLandId),
      },
    });
  };

  const renderInformation = (
    icon: keyof typeof Ionicons.glyphMap,
    label: string,
    value: string,
  ) => (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 17,
      }}
    >
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: 12,
          backgroundColor: "#F0FDF4",
          alignItems: "center",
          justifyContent: "center",
          marginRight: 12,
        }}
      >
        <Ionicons name={icon} size={20} color={Colors.primary} />
      </View>

      <View style={{ flex: 1 }}>
        <Text
          style={{
            fontSize: 12,
            color: Colors.textSecondary,
            marginBottom: 4,
          }}
        >
          {label}
        </Text>

        <Text
          style={{
            fontSize: 14,
            fontWeight: "600",
            color: Colors.text,
          }}
        >
          {value || "-"}
        </Text>
      </View>
    </View>
  );

  const renderLand = (land: AssignmentLand, index: number) => {
    const isSelected = selectedLandId === land.id;

    return (
      <Pressable
        key={land.id}
        onPress={() => setSelectedLandId(land.id)}
        style={({ pressed }) => ({
          backgroundColor: isSelected ? "#F0FDF4" : Colors.surface,
          borderWidth: isSelected ? 1.5 : 1,
          borderColor: isSelected ? Colors.primary : Colors.border,
          borderRadius: Radius.lg,
          padding: 16,
          marginBottom: 12,
          opacity: pressed ? 0.8 : 1,
        })}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 13,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                backgroundColor: isSelected ? "#DCFCE7" : "#F1F5F9",
                alignItems: "center",
                justifyContent: "center",
                marginRight: 10,
              }}
            >
              <Ionicons name="map-outline" size={19} color={Colors.primary} />
            </View>

            <View>
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "700",
                  color: Colors.text,
                }}
              >
                Lahan {index + 1}
              </Text>

              <Text
                style={{
                  fontSize: 12,
                  color: Colors.textSecondary,
                  marginTop: 2,
                }}
              >
                Bidang: {land.field_number || "-"}
              </Text>
            </View>
          </View>

          <Ionicons
            name={isSelected ? "checkmark-circle" : "ellipse-outline"}
            size={23}
            color={isSelected ? Colors.primary : Colors.placeholder}
          />
        </View>

        <View
          style={{
            height: 1,
            backgroundColor: Colors.border,
            marginBottom: 13,
          }}
        />

        <View style={{ flexDirection: "row", gap: 10 }}>
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: 12,
                color: Colors.textSecondary,
              }}
            >
              Luas Lahan
            </Text>

            <Text
              style={{
                fontSize: 14,
                fontWeight: "700",
                color: Colors.text,
                marginTop: 4,
              }}
            >
              {formatArea(land.area)} Ha
            </Text>
          </View>

          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: 12,
                color: Colors.textSecondary,
              }}
            >
              Nomor Bidang
            </Text>

            <Text
              style={{
                fontSize: 14,
                fontWeight: "700",
                color: Colors.text,
                marginTop: 4,
              }}
            >
              {land.field_number || "-"}
            </Text>
          </View>
        </View>

        <View
          style={{
            flexDirection: "row",
            marginTop: 14,
            alignItems: "flex-start",
          }}
        >
          <Ionicons
            name="location-outline"
            size={17}
            color={Colors.primary}
            style={{ marginRight: 7, marginTop: 1 }}
          />

          <Text
            style={{
              flex: 1,
              fontSize: 12,
              color: Colors.textSecondary,
              lineHeight: 18,
            }}
          >
            {land.address || "Alamat lahan belum tersedia"}
          </Text>
        </View>

        {isSelected && (
          <View
            style={{
              alignSelf: "flex-start",
              backgroundColor: "#DCFCE7",
              paddingHorizontal: 10,
              paddingVertical: 5,
              borderRadius: 7,
              marginTop: 13,
            }}
          >
            <Text
              style={{
                color: Colors.primary,
                fontSize: 11,
                fontWeight: "700",
              }}
            >
              Lahan Dipilih
            </Text>
          </View>
        )}
      </Pressable>
    );
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Colors.background,
      }}
    >
      <Stack.Screen options={{ headerShown: false }} />

      {/* LOADING */}
      {isLoading && (
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <ActivityIndicator size="large" color={Colors.primary} />

          <Text
            style={{
              fontSize: 14,
              color: Colors.textSecondary,
              marginTop: 13,
            }}
          >
            Mengambil detail penugasan...
          </Text>
        </View>
      )}

      {/* ERROR */}
      {!isLoading && errorMessage !== "" && (
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            padding: 25,
          }}
        >
          <Ionicons
            name="cloud-offline-outline"
            size={45}
            color={Colors.danger}
          />

          <Text
            style={{
              fontSize: 17,
              fontWeight: "700",
              color: Colors.text,
              marginTop: 15,
            }}
          >
            Gagal Memuat Penugasan
          </Text>

          <Text
            style={{
              fontSize: 13,
              color: Colors.textSecondary,
              textAlign: "center",
              marginTop: 8,
            }}
          >
            {errorMessage}
          </Text>

          <Pressable
            onPress={() => router.back()}
            style={{
              backgroundColor: Colors.primary,
              paddingHorizontal: 25,
              paddingVertical: 12,
              borderRadius: Radius.md,
              marginTop: 22,
            }}
          >
            <Text
              style={{
                color: "#FFFFFF",
                fontWeight: "600",
              }}
            >
              Kembali
            </Text>
          </Pressable>
        </View>
      )}

      {/* DETAIL CONTENT */}
      {!isLoading && !errorMessage && assignment && (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: 35,
          }}
        >
          {/* HEADER */}
          <View
            style={{
              backgroundColor: Colors.primary,
              paddingHorizontal: 22,
              paddingTop: 25,
              paddingBottom: 30,
              borderBottomLeftRadius: 28,
              borderBottomRightRadius: 28,
            }}
          >
            <Pressable
              onPress={() => router.back()}
              style={{
                width: 42,
                height: 42,
                borderRadius: 13,
                backgroundColor: "rgba(255,255,255,0.15)",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 22,
              }}
            >
              <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
            </Pressable>

            <Text
              style={{
                fontSize: 24,
                fontWeight: "800",
                color: "#FFFFFF",
              }}
            >
              Detail Penugasan
            </Text>

            <Text
              style={{
                fontSize: 13,
                color: "#DCFCE7",
                marginTop: 7,
                lineHeight: 20,
              }}
            >
              Informasi petani dan lahan yang menjadi tanggung jawab Anda.
            </Text>
          </View>

          <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
            {/* FARMER INFORMATION */}
            <View
              style={{
                backgroundColor: Colors.surface,
                borderRadius: Radius.lg,
                padding: 18,
                marginBottom: 16,
                borderWidth: 1,
                borderColor: Colors.border,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginBottom: 18,
                }}
              >
                <View
                  style={{
                    width: 43,
                    height: 43,
                    borderRadius: 13,
                    backgroundColor: "#DCFCE7",
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: 12,
                  }}
                >
                  <Ionicons
                    name="person-outline"
                    size={23}
                    color={Colors.primary}
                  />
                </View>

                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: "700",
                      color: Colors.text,
                    }}
                  >
                    Informasi Petani
                  </Text>

                  <Text
                    style={{
                      fontSize: 12,
                      color: Colors.textSecondary,
                      marginTop: 3,
                    }}
                  >
                    Data identitas petani
                  </Text>
                </View>

                <View
                  style={{
                    backgroundColor: "#DCFCE7",
                    paddingHorizontal: 10,
                    paddingVertical: 6,
                    borderRadius: 8,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 11,
                      fontWeight: "700",
                      color: "#15803D",
                    }}
                  >
                    Aktif
                  </Text>
                </View>
              </View>

              {renderInformation(
                "person-outline",
                "Nama Petani",
                assignment.farmer?.name || "-",
              )}

              {renderInformation(
                "card-outline",
                "NIK",
                assignment.farmer?.nik || "-",
              )}

              {renderInformation(
                "people-outline",
                "Kelompok Tani",
                assignment.farmer_group?.name || "-",
              )}

              {renderInformation(
                "location-outline",
                "Alamat Petani",
                assignment.farmer?.address || "-",
              )}
            </View>

            {/* LAND SUMMARY */}
            <View
              style={{
                backgroundColor: Colors.surface,
                borderRadius: Radius.lg,
                padding: 18,
                marginBottom: 16,
                borderWidth: 1,
                borderColor: Colors.border,
              }}
            >
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "700",
                  color: Colors.text,
                }}
              >
                Ringkasan Lahan
              </Text>

              <View
                style={{
                  flexDirection: "row",
                  gap: 10,
                  marginTop: 15,
                }}
              >
                <View
                  style={{
                    flex: 1,
                    backgroundColor: "#F0FDF4",
                    borderRadius: 12,
                    padding: 13,
                  }}
                >
                  <Ionicons
                    name="map-outline"
                    size={21}
                    color={Colors.primary}
                  />

                  <Text
                    style={{
                      fontSize: 20,
                      fontWeight: "800",
                      color: Colors.primary,
                      marginTop: 7,
                    }}
                  >
                    {assignment.land_summary?.total_lands ?? 0}
                  </Text>

                  <Text
                    style={{
                      fontSize: 11,
                      color: Colors.textSecondary,
                      marginTop: 3,
                    }}
                  >
                    Total Lahan
                  </Text>
                </View>

                <View
                  style={{
                    flex: 1,
                    backgroundColor: "#F0FDF4",
                    borderRadius: 12,
                    padding: 13,
                  }}
                >
                  <Ionicons
                    name="resize-outline"
                    size={21}
                    color={Colors.primary}
                  />

                  <Text
                    style={{
                      fontSize: 20,
                      fontWeight: "800",
                      color: Colors.primary,
                      marginTop: 7,
                    }}
                  >
                    {formatArea(assignment.land_summary?.total_area ?? 0)}
                  </Text>

                  <Text
                    style={{
                      fontSize: 11,
                      color: Colors.textSecondary,
                      marginTop: 3,
                    }}
                  >
                    Total Luas (Ha)
                  </Text>
                </View>
              </View>
            </View>

            {/* LAND SELECTION */}
            <View style={{ marginBottom: 15 }}>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "800",
                  color: Colors.text,
                }}
              >
                Pilih Lahan
              </Text>

              <Text
                style={{
                  fontSize: 13,
                  color: Colors.textSecondary,
                  lineHeight: 19,
                  marginTop: 6,
                  marginBottom: 14,
                }}
              >
                Pilih bidang lahan yang akan menjadi lokasi pelaksanaan
                kegiatan.
              </Text>

              {assignment.lands?.length > 0 ? (
                assignment.lands.map(renderLand)
              ) : (
                <View
                  style={{
                    backgroundColor: Colors.surface,
                    padding: 20,
                    borderRadius: Radius.lg,
                    alignItems: "center",
                  }}
                >
                  <Ionicons
                    name="alert-circle-outline"
                    size={30}
                    color={Colors.warning}
                  />

                  <Text
                    style={{
                      color: Colors.textSecondary,
                      fontSize: 13,
                      textAlign: "center",
                      marginTop: 10,
                    }}
                  >
                    Data lahan belum tersedia pada penugasan ini.
                  </Text>
                </View>
              )}
            </View>

            {/* SELECTED LAND INFO */}
            {selectedLand && (
              <View
                style={{
                  backgroundColor: "#F0FDF4",
                  borderWidth: 1,
                  borderColor: "#BBF7D0",
                  borderRadius: Radius.md,
                  padding: 14,
                  marginBottom: 16,
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Ionicons
                    name="checkmark-circle"
                    size={20}
                    color={Colors.success}
                  />

                  <Text
                    style={{
                      fontSize: 13,
                      fontWeight: "700",
                      color: Colors.primary,
                      marginLeft: 8,
                    }}
                  >
                    Lahan telah dipilih
                  </Text>
                </View>

                <Text
                  style={{
                    fontSize: 13,
                    color: Colors.text,
                    marginTop: 7,
                  }}
                >
                  Nomor Bidang: {selectedLand.field_number || "-"}
                </Text>
              </View>
            )}

            {/* START BUTTON */}
            <Pressable
              onPress={handleStartActivity}
              disabled={!selectedLandId}
              style={({ pressed }) => ({
                minHeight: 53,
                backgroundColor: selectedLandId ? Colors.primary : "#94A3B8",
                borderRadius: Radius.md,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                opacity: pressed ? 0.85 : 1,
              })}
            >
              <Ionicons name="clipboard-outline" size={21} color="#FFFFFF" />

              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "700",
                  color: "#FFFFFF",
                }}
              >
                Mulai Pelaksanaan Kegiatan
              </Text>

              <Ionicons name="arrow-forward" size={19} color="#FFFFFF" />
            </Pressable>

            <Text
              style={{
                fontSize: 11,
                color: Colors.textSecondary,
                textAlign: "center",
                marginTop: 12,
                lineHeight: 17,
              }}
            >
              Pastikan bidang lahan yang dipilih sudah sesuai dengan lokasi
              pekerjaan di lapangan.
            </Text>
          </View>
        </ScrollView>
      )}
    </View>
  );
}
