import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  FlatList,
  SafeAreaView,
  StatusBar,
  Platform,
  Alert,
} from 'react-native';

// Data master 5 pilihan mood wajib
const DAFTAR_MOOD = [
  {
    id: 'happy',
    emoji: '😊',
    label: 'Happy',
    warna: '#16A34A',
    warnaBg: '#DCFCE7',
    pesan: 'Luar biasa! Pertahankan energi positifmu hari ini ya!',
  },
  {
    id: 'neutral',
    emoji: '😐',
    label: 'Neutral',
    warna: '#2563EB',
    warnaBg: '#DBEAFE',
    pesan: 'Hari yang tenang dan stabil. Nikmati ritme harimu.',
  },
  {
    id: 'sad',
    emoji: '😢',
    label: 'Sad',
    warna: '#4F46E5',
    warnaBg: '#E0E7FF',
    pesan: 'Tidak apa-apa merasa sedih. Tarik napas dalam dan beri waktu untuk dirimu.',
  },
  {
    id: 'angry',
    emoji: '😠',
    label: 'Angry',
    warna: '#DC2626',
    warnaBg: '#FEE2E2',
    pesan: 'Coba tenangkan pikiran sejenak sebelum mengambil keputusan.',
  },
  {
    id: 'tired',
    emoji: '😴',
    label: 'Tired',
    warna: '#D97706',
    warnaBg: '#FEF3C7',
    pesan: 'Tubuhmu butuh istirahat. Jangan lupa minum air dan tidur cukup!',
  },
];

export default function App() {
  // === 1. DEKLARASI STATE (Minimal 3 tipe data berbeda: string/null, string, number, array, boolean) ===
  const [selectedMood, setSelectedMood] = useState(null); // Object / null
  const [catatan, setCatatan] = useState(''); // String
  const [jumlahHari, setJumlahHari] = useState(0); // Number (Counter Hari)
  const [riwayatMood, setRiwayatMood] = useState([]); // Array (Bonus +5: Riwayat FlatList)
  const [isDarkMode, setIsDarkMode] = useState(false); // Boolean (Bonus +5: Dark Mode)

  const MAX_KARAKTER = 100;
  const sisaKarakter = MAX_KARAKTER - catatan.length;

  // === 2. EVENT HANDLERS TERPISAH (Minimal 2 handler) ===
  // Handler 1: Memilih mood
  const handlePilihMood = (moodItem) => {
    setSelectedMood(moodItem);
  };

  // Handler 2: Menyimpan / Submit entri mood hari ini
  const handleSimpanMood = () => {
    if (!selectedMood) {
      Alert.alert('Pilih Mood Dulu', 'Silakan pilih salah satu emoji mood hari ini!');
      return;
    }

    const waktuSekarang = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const entriBaru = {
      id: Date.now().toString(),
      hariKe: jumlahHari + 1,
      moodId: selectedMood.id,
      emoji: selectedMood.emoji,
      label: selectedMood.label,
      warna: selectedMood.warna,
      catatan: catatan.trim() === '' ? 'Tidak ada catatan tambahan.' : catatan.trim(),
      waktu: waktuSekarang,
    };

    // Update state tanpa mutasi langsung
    setRiwayatMood([entriBaru, ...riwayatMood]);
    setJumlahHari(jumlahHari + 1);
    setCatatan('');
    setSelectedMood(null);
  };

  // Handler 3: Reset semua state ke kondisi awal
  const handleReset = () => {
    setSelectedMood(null);
    setCatatan('');
    setJumlahHari(0);
    setRiwayatMood([]);
  };

  // Handler 4: Toggle Dark Mode (Bonus +5)
  const handleToggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Tema dinamis (Light vs Dark Mode)
  const tema = {
    bgLayar: isDarkMode ? '#0F172A' : '#F1F5F9',
    bgCard: isDarkMode ? '#1E293B' : '#FFFFFF',
    teksUtama: isDarkMode ? '#F8FAFC' : '#0F172A',
    teksSekunder: isDarkMode ? '#94A3B8' : '#475569',
    border: isDarkMode ? '#334155' : '#E2E8F0',
    bgInput: isDarkMode ? '#0F172A' : '#F8FAFC',
  };

  // Header & Form bagian atas yang dimasukkan ke ListHeaderComponent agar seluruh layar mulus di-scroll
  const renderHeaderKonten = () => (
    <View>
      {/* Card Counter Hari & Tombol Reset */}
      <View style={[styles.card, { backgroundColor: tema.bgCard, borderColor: tema.border }]}>
        <View style={styles.rowBetween}>
          <View>
            <Text style={[styles.labelKecil, { color: tema.teksSekunder }]}>
              TOTAL CATATAN MOOD
            </Text>
            <Text style={[styles.angkaCounter, { color: tema.teksUtama }]}>
              {jumlahHari} Hari Tercatat
            </Text>
          </View>

          {/* CONDITIONAL RENDERING 1 (&&): Tombol Reset HANYA tampil jika sudah ada >= 1 entri */}
          {jumlahHari > 0 && (
            <TouchableOpacity style={styles.tombolReset} onPress={handleReset}>
              <Text style={styles.teksTombolReset}>Reset Semua</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Card Pemilihan Mood */}
      <View style={[styles.card, { backgroundColor: tema.bgCard, borderColor: tema.border }]}>
        <Text style={[styles.judulSection, { color: tema.teksUtama }]}>
          Bagaimana perasaanmu hari ini?
        </Text>

        {/* 5 Pilihan Mood dengan Dynamic Styling */}
        <View style={styles.moodContainer}>
          {DAFTAR_MOOD.map((item) => {
            const isSelected = selectedMood?.id === item.id;
            return (
              <TouchableOpacity
                key={item.id}
                onPress={() => handlePilihMood(item)}
                activeOpacity={0.8}
                style={[
                  styles.tombolMood,
                  {
                    backgroundColor: isSelected ? item.warnaBg : tema.bgInput,
                    borderColor: isSelected ? item.warna : tema.border,
                    transform: [{ scale: isSelected ? 1.06 : 1 }],
                  },
                ]}
              >
                <Text style={styles.emojiBesar}>{item.emoji}</Text>
                <Text
                  style={[
                    styles.labelMood,
                    { color: isSelected ? item.warna : tema.teksSekunder },
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* CONDITIONAL RENDERING 2 (Ternary ? :): Pesan berbeda sesuai mood yang dipilih */}
        {selectedMood ? (
          <View
            style={[
              styles.kotakPesan,
              { backgroundColor: selectedMood.warnaBg, borderColor: selectedMood.warna },
            ]}
          >
            <Text style={[styles.teksPesan, { color: selectedMood.warna }]}>
              {selectedMood.emoji} {selectedMood.pesan}
            </Text>
          </View>
        ) : (
          <View style={[styles.kotakPesanKosong, { borderColor: tema.border }]}>
            <Text style={[styles.teksPesanKosong, { color: tema.teksSekunder }]}>
              Tap salah satu emoji di atas untuk memilih mood-mu.
            </Text>
          </View>
        )}

        {/* Input Catatan Singkat (Max 100 Karakter) */}
        <View style={styles.rowBetween}>
          <Text style={[styles.labelInput, { color: tema.teksUtama }]}>
            Catatan Singkat (Opsional)
          </Text>
          <Text
            style={[
              styles.sisaKarakter,
              { color: sisaKarakter <= 15 ? '#DC2626' : tema.teksSekunder },
            ]}
          >
            Sisa {sisaKarakter} karakter
          </Text>
        </View>

        <TextInput
          style={[
            styles.inputCatatan,
            {
              backgroundColor: tema.bgInput,
              color: tema.teksUtama,
              borderColor: tema.border,
            },
          ]}
          placeholder="Ceritakan singkat harimu..."
          placeholderTextColor="#94A3B8"
          maxLength={MAX_KARAKTER}
          value={catatan}
          onChangeText={setCatatan}
        />

        {/* Tombol Submit */}
        <TouchableOpacity
          style={[
            styles.tombolSimpan,
            { backgroundColor: selectedMood ? '#2563EB' : '#94A3B8' },
          ]}
          onPress={handleSimpanMood}
        >
          <Text style={styles.teksTombolSimpan}>Simpan Mood Hari Ini</Text>
        </TouchableOpacity>
      </View>

      {/* BONUS +10 POIN: Statistik Persentase Mood dengan Progress Bar (tampil jika ada data) */}
      {riwayatMood.length > 0 && (
        <View style={[styles.card, { backgroundColor: tema.bgCard, borderColor: tema.border }]}>
          <Text style={[styles.judulSection, { color: tema.teksUtama }]}>
            Statistik Mood Mingguan
          </Text>
          {DAFTAR_MOOD.map((m) => {
            const jumlahItem = riwayatMood.filter((r) => r.moodId === m.id).length;
            const persen = Math.round((jumlahItem / riwayatMood.length) * 100);
            return (
              <View key={m.id} style={styles.barRow}>
                <Text style={[styles.barLabel, { color: tema.teksUtama }]}>
                  {m.emoji} {m.label}
                </Text>
                <View style={[styles.progressTrack, { backgroundColor: tema.bgInput }]}>
                  <View
                    style={[
                      styles.progressFill,
                      { width: `${persen}%`, backgroundColor: m.warna },
                    ]}
                  />
                </View>
                <Text style={[styles.barPersen, { color: tema.teksSekunder }]}>
                  {persen}%
                </Text>
              </View>
            );
          })}
        </View>
      )}

      {/* Judul Daftar Riwayat */}
      <Text style={[styles.judulRiwayat, { color: tema.teksUtama }]}>
        Riwayat Catatan Mood ({riwayatMood.length})
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.layar, { backgroundColor: tema.bgLayar }]}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={isDarkMode ? '#020617' : '#1E3A8A'}
      />

      {/* Header Aplikasi + Tombol Dark Mode Toggle (Bonus +5) */}
      <View
        style={[
          styles.header,
          { backgroundColor: isDarkMode ? '#020617' : '#1E3A8A' },
        ]}
      >
        <View>
          <Text style={styles.subHeader}>Daily Mood Tracker</Text>
          <Text style={styles.judulHeader}>MyMood 🎭</Text>
        </View>

        <TouchableOpacity style={styles.tombolTema} onPress={handleToggleDarkMode}>
          <Text style={styles.teksTombolTema}>
            {isDarkMode ? '☀️ Light' : '🌙 Dark'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* BONUS +5 POIN: FlatList untuk menampilkan riwayat entri mood */}
      <FlatList
        data={riwayatMood}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeaderKonten}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={[styles.emptyCard, { backgroundColor: tema.bgCard, borderColor: tema.border }]}>
            <Text style={[styles.teksKosong, { color: tema.teksSekunder }]}>
              Belum ada riwayat mood. Yuk pilih mood pertamamu di atas!
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View
            style={[
              styles.riwayatCard,
              {
                backgroundColor: tema.bgCard,
                borderColor: tema.border,
                borderLeftColor: item.warna,
              },
            ]}
          >
            <View style={styles.rowBetween}>
              <Text style={[styles.riwayatJudul, { color: tema.teksUtama }]}>
                {item.emoji} Hari ke-{item.hariKe} · {item.label}
              </Text>
              <Text style={[styles.riwayatWaktu, { color: tema.teksSekunder }]}>
                {item.waktu}
              </Text>
            </View>
            <Text style={[styles.riwayatCatatan, { color: tema.teksSekunder }]}>
              {item.catatan}
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subHeader: {
    color: '#93C5FD',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  judulHeader: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  tombolTema: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  teksTombolTema: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },
  listContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  card: {
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  labelKecil: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  angkaCounter: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 2,
  },
  tombolReset: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FCA5A5',
  },
  teksTombolReset: {
    color: '#DC2626',
    fontWeight: 'bold',
    fontSize: 12,
  },
  judulSection: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  moodContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  tombolMood: {
    width: '18.5%',
    aspectRatio: 0.85,
    borderRadius: 12,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 6,
  },
  emojiBesar: {
    fontSize: 26,
  },
  labelMood: {
    fontSize: 11,
    fontWeight: 'bold',
    marginTop: 4,
  },
  kotakPesan: {
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 14,
  },
  teksPesan: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
  },
  kotakPesanKosong: {
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderStyle: 'dashed',
    marginBottom: 14,
  },
  teksPesanKosong: {
    fontSize: 13,
    textAlign: 'center',
  },
  labelInput: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
  },
  sisaKarakter: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 6,
  },
  inputCatatan: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    marginBottom: 14,
  },
  tombolSimpan: {
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  teksTombolSimpan: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  barRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  barLabel: {
    width: 85,
    fontSize: 12,
    fontWeight: '600',
  },
  progressTrack: {
    flex: 1,
    height: 10,
    borderRadius: 5,
    overflow: 'hidden',
    marginHorizontal: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 5,
  },
  barPersen: {
    width: 38,
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'right',
  },
  judulRiwayat: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    marginTop: 4,
  },
  emptyCard: {
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  teksKosong: {
    fontSize: 13,
    textAlign: 'center',
  },
  riwayatCard: {
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderLeftWidth: 5,
  },
  riwayatJudul: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  riwayatWaktu: {
    fontSize: 12,
  },
  riwayatCatatan: {
    fontSize: 13,
    marginTop: 4,
    lineHeight: 18,
  },
});