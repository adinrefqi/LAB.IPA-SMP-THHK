-- LabStream Seed Data
-- SMP Tunas Hidup Harapan Kita

-- =====================================================
-- CLASSES
-- =====================================================
INSERT INTO classes (id, name, level, academic_year) VALUES
  ('a1000000-0001-0000-0000-000000000001', 'VII-A', 7, '2025/2026'),
  ('a1000000-0001-0000-0000-000000000002', 'VII-B', 7, '2025/2026'),
  ('a1000000-0001-0000-0000-000000000003', 'VIII-A', 8, '2025/2026'),
  ('a1000000-0001-0000-0000-000000000004', 'VIII-B', 8, '2025/2026'),
  ('a1000000-0001-0000-0000-000000000005', 'IX-A', 9, '2025/2026');

-- =====================================================
-- INVENTORY CATEGORIES
-- =====================================================
INSERT INTO inventory_categories (id, name, type, description, icon) VALUES
  ('c1000000-0001-0000-0000-000000000001', 'Mikroskop & Optik', 'equipment', 'Alat-alat untuk pengamatan dan optik', 'Microscope'),
  ('c1000000-0001-0000-0000-000000000002', 'Peralatan Gelas', 'equipment', 'Gelas kimia, tabung reaksi, pipet, dll', 'Beaker'),
  ('c1000000-0001-0000-0000-000000000003', 'Peralatan Ukur', 'equipment', 'Termometer, neraca, jangka sorong, dll', 'Ruler'),
  ('c1000000-0001-0000-0000-000000000004', 'Model & Atlas', 'equipment', 'Model anatomi, globe, atlas', 'BookOpen'),
  ('c1000000-0001-0000-0000-000000000005', 'Bahan Kimia Umum', 'chemical', 'Bahan kimia untuk praktikum umum', 'FlaskConical'),
  ('c1000000-0001-0000-0000-000000000006', 'Bahan Habis Pakai', 'consumable', 'Kertas lakmus, kapas, tissue, dll', 'Package');

-- =====================================================
-- INVENTORY ITEMS - Equipment (Mikroskop)
-- =====================================================
INSERT INTO inventory_items (id, name, category_id, quantity, unit, location, qr_code, condition, min_stock, supplier) VALUES
  ('10000000-0001-0000-0000-000000000001', 'Mikroskop Cahaya', 'c1000000-0001-0000-0000-000000000001', 20, 'pcs', 'Lemari A1', 'QR-MIKRO-001', 'good', 5, 'Toko Alat Lab Jakarta'),
  ('10000000-0001-0000-0000-000000000002', 'Mikroskop Digital', 'c1000000-0001-0000-0000-000000000001', 3, 'pcs', 'Lemari A1', 'QR-MIKRO-002', 'good', 1, 'Toko Alat Lab Jakarta'),
  ('10000000-0001-0000-0000-000000000003', 'Kaca Pembesar (Lup)', 'c1000000-0001-0000-0000-000000000001', 15, 'pcs', 'Lemari A1', 'QR-LUP-001', 'good', 3, 'Toko Alat Lab Jakarta'),
  ('10000000-0001-0000-0000-000000000004', 'Cermin Optik', 'c1000000-0001-0000-0000-000000000001', 10, 'pcs', 'Lemari A1', 'QR-CERMIN-001', 'good', 2, 'Toko Alat Lab Jakarta');

-- =====================================================
-- INVENTORY ITEMS - Equipment (Peralatan Gelas)
-- =====================================================
INSERT INTO inventory_items (id, name, category_id, quantity, unit, location, qr_code, condition, min_stock, supplier) VALUES
  ('10000000-0001-0000-0000-000000000010', 'Gelas Kimia 250ml', 'c1000000-0001-0000-0000-000000000002', 50, 'pcs', 'Lemari B1', 'QR-GK-250', 'good', 10, 'Toko Alat Lab Jakarta'),
  ('10000000-0001-0000-0000-000000000011', 'Gelas Kimia 500ml', 'c1000000-0001-0000-0000-000000000002', 30, 'pcs', 'Lemari B1', 'QR-GK-500', 'good', 8, 'Toko Alat Lab Jakarta'),
  ('10000000-0001-0000-0000-000000000012', 'Tabung Reaksi', 'c1000000-0001-0000-0000-000000000002', 80, 'pcs', 'Lemari B2', 'QR-TR-001', 'good', 20, 'Toko Alat Lab Jakarta'),
  ('10000000-0001-0000-0000-000000000013', 'Pipet Tetes', 'c1000000-0001-0000-0000-000000000002', 40, 'pcs', 'Lemari B2', 'QR-PIPET-001', 'good', 10, 'Toko Alat Lab Jakarta'),
  ('10000000-0001-0000-0000-000000000014', 'Erlenmeyer 250ml', 'c1000000-0001-0000-0000-000000000002', 35, 'pcs', 'Lemari B1', 'QR-ERL-250', 'good', 10, 'Toko Alat Lab Jakarta'),
  ('10000000-0001-0000-0000-000000000015', 'Silinder Ukur 100ml', 'c1000000-0001-0000-0000-000000000002', 20, 'pcs', 'Lemari B2', 'QR-SU-100', 'good', 5, 'Toko Alat Lab Jakarta');

-- =====================================================
-- INVENTORY ITEMS - Equipment (Peralatan Ukur)
-- =====================================================
INSERT INTO inventory_items (id, name, category_id, quantity, unit, location, qr_code, condition, min_stock, supplier) VALUES
  ('10000000-0001-0000-0000-000000000020', 'Termometer 100C', 'c1000000-0001-0000-0000-000000000003', 25, 'pcs', 'Lemari C1', 'QR-TERM-100', 'good', 5, 'Toko Alat Lab Jakarta'),
  ('10000000-0001-0000-0000-000000000021', 'Neraca Digital 500g', 'c1000000-0001-0000-0000-000000000003', 10, 'pcs', 'Lemari C1', 'QR-NERACA-500', 'good', 3, 'Toko Alat Lab Jakarta'),
  ('10000000-0001-0000-0000-000000000022', 'Jangka Sorong', 'c1000000-0001-0000-0000-000000000003', 15, 'pcs', 'Lemari C1', 'QR-JS-001', 'good', 3, 'Toko Alat Lab Jakarta'),
  ('10000000-0001-0000-0000-000000000023', 'Stopwatch Digital', 'c1000000-0001-0000-0000-000000000003', 12, 'pcs', 'Lemari C1', 'QR-STOP-001', 'good', 3, 'Toko Alat Lab Jakarta'),
  ('10000000-0001-0000-0000-000000000024', 'Multimeter', 'c1000000-0001-0000-0000-000000000003', 8, 'pcs', 'Lemari C2', 'QR-MULTI-001', 'good', 2, 'Toko Alat Lab Jakarta');

-- =====================================================
-- INVENTORY ITEMS - Equipment (Model & Atlas)
-- =====================================================
INSERT INTO inventory_items (id, name, category_id, quantity, unit, location, qr_code, condition, min_stock, supplier) VALUES
  ('10000000-0001-0000-0000-000000000030', 'Model Anatomi Manusia', 'c1000000-0001-0000-0000-000000000004', 5, 'pcs', 'Lemari D1', 'QR-MODEL-ANAT', 'good', 1, 'Education Supply'),
  ('10000000-0001-0000-0000-000000000031', 'Model Sel Hewan', 'c1000000-0001-0000-0000-000000000004', 10, 'pcs', 'Lemari D1', 'QR-MODEL-SEL-H', 'good', 2, 'Education Supply'),
  ('10000000-0001-0000-0000-000000000032', 'Model Sel Tumbuhan', 'c1000000-0001-0000-0000-000000000004', 10, 'pcs', 'Lemari D1', 'QR-MODEL-SEL-T', 'good', 2, 'Education Supply'),
  ('10000000-0001-0000-0000-000000000033', 'Globe Bumi', 'c1000000-0001-0000-0000-000000000004', 3, 'pcs', 'Lemari D1', 'QR-GLOBE-001', 'good', 1, 'Education Supply');

-- =====================================================
-- INVENTORY ITEMS - Chemicals
-- =====================================================
INSERT INTO inventory_items (id, name, category_id, quantity, unit, location, qr_code, condition, min_stock, supplier) VALUES
  ('20000000-0001-0000-0000-000000000001', 'Akuades (Air Suling)', 'c1000000-0001-0000-0000-000000000005', 20, 'liter', 'Lemari Kimia A', 'QR-AKUAD-001', 'good', 5, 'CV Chemical Solusindo'),
  ('20000000-0001-0000-0000-000000000002', 'Alkohol 70%', 'c1000000-0001-0000-0000-000000000005', 15, 'liter', 'Lemari Kimia A', 'QR-ALKOHOL-70', 'good', 3, 'CV Chemical Solusindo'),
  ('20000000-0001-0000-0000-000000000003', 'Asam Klorida (HCl)', 'c1000000-0001-0000-0000-000000000005', 5, 'liter', 'Lemari Kimia B', 'QR-HCL-001', 'good', 2, 'CV Chemical Solusindo'),
  ('20000000-0001-0000-0000-000000000004', 'Natrium Hidroksida (NaOH)', 'c1000000-0001-0000-0000-000000000005', 3, 'kg', 'Lemari Kimia B', 'QR-NAOH-001', 'good', 1, 'CV Chemical Solusindo'),
  ('20000000-0001-0000-0000-000000000005', 'Kertas Lakmus Merah', 'c1000000-0001-0000-0000-000000000005', 50, 'lembar', 'Lemari Kimia C', 'QR-LAKM-001', 'good', 10, 'CV Chemical Solusindo'),
  ('20000000-0001-0000-0000-000000000006', 'Kertas Lakmus Biru', 'c1000000-0001-0000-0000-000000000005', 50, 'lembar', 'Lemari Kimia C', 'QR-LAKM-002', 'good', 10, 'CV Chemical Solusindo'),
  ('20000000-0001-0000-0000-000000000007', 'Benedict Reagent', 'c1000000-0001-0000-0000-000000000005', 2, 'liter', 'Lemari Kimia B', 'QR-BENED-001', 'good', 1, 'CV Chemical Solusindo'),
  ('20000000-0001-0000-0000-000000000008', 'Larutan Yodium', 'c1000000-0001-0000-0000-000000000005', 1, 'liter', 'Lemari Kimia B', 'QR-YOD-001', 'good', 1, 'CV Chemical Solusindo'),
  ('20000000-0001-0000-0000-000000000009', 'Methyl Orange', 'c1000000-0001-0000-0000-000000000005', 500, 'ml', 'Lemari Kimia C', 'QR-MO-001', 'good', 100, 'CV Chemical Solusindo'),
  ('20000000-0001-0000-0000-000000000010', 'Indikator pH Universal', 'c1000000-0001-0000-0000-000000000005', 10, 'pcs', 'Lemari Kimia C', 'QR-PH-UNI', 'good', 3, 'CV Chemical Solusindo');

-- Chemicals table extension
INSERT INTO chemicals (inventory_item_id, cas_number, formula, hazard_class, storage_requirements, expiration_date) VALUES
  ('20000000-0001-0000-0000-000000000002', '64-17-5', 'C2H5OH', ARRAY['flammable'], 'Simpan di tempat sejuk, jauh dari api', '2027-06-01'),
  ('20000000-0001-0000-0000-000000000003', '7647-01-0', 'HCl', ARRAY['corrosive', 'toxic'], 'Simpan di tempat terkunci, gunakan hood', '2028-01-15'),
  ('20000000-0001-0000-0000-000000000004', '1310-73-2', 'NaOH', ARRAY['corrosive'], 'Simpan di tempat kering', '2028-06-01');

-- =====================================================
-- INVENTORY ITEMS - Consumables
-- =====================================================
INSERT INTO inventory_items (id, name, category_id, quantity, unit, location, qr_code, condition, min_stock, supplier) VALUES
  ('30000000-0001-0000-0000-000000000001', 'Kapas', 'c1000000-0001-0000-0000-000000000006', 20, 'roll', 'Lemari Habis Pakai', 'QR-KAPAS-001', 'good', 5, 'Toko ATK Sekolah'),
  ('30000000-0001-0000-0000-000000000002', 'Tisu', 'c1000000-0001-0000-0000-000000000006', 30, 'box', 'Lemari Habis Pakai', 'QR-TISU-001', 'good', 5, 'Toko ATK Sekolah'),
  ('30000000-0001-0000-0000-000000000003', 'Korek Api', 'c1000000-0001-0000-0000-000000000006', 10, 'box', 'Lemari Habis Pakai', 'QR-KOREK-001', 'good', 3, 'Toko ATK Sekolah'),
  ('30000000-0001-0000-0000-000000000004', 'Plastik MW', 'c1000000-0001-0000-0000-000000000006', 5, 'roll', 'Lemari Habis Pakai', 'QR-PLASTIK-MW', 'good', 2, 'Toko ATK Sekolah'),
  ('30000000-0001-0000-0000-000000000005', 'Gabus', 'c1000000-0001-0000-0000-000000000006', 20, 'pcs', 'Lemari Habis Pakai', 'QR-GABUS-001', 'good', 5, 'Toko ATK Sekolah'),
  ('30000000-0001-0000-0000-000000000006', 'Karton / Triplek', 'c1000000-0001-0000-0000-000000000006', 10, 'lembar', 'Lemari Habis Pakai', 'QR-KARTON-001', 'good', 3, 'Toko ATK Sekolah'),
  ('30000000-0001-0000-0000-000000000007', 'Lilin', 'c1000000-0001-0000-0000-000000000006', 15, 'pcs', 'Lemari Habis Pakai', 'QR-LILIN-001', 'good', 5, 'Toko ATK Sekolah'),
  ('30000000-0001-0000-0000-000000000008', 'Benang', 'c1000000-0001-0000-0000-000000000006', 10, 'roll', 'Lemari Habis Pakai', 'QR-BENANG-001', 'good', 3, 'Toko ATK Sekolah');

-- =====================================================
-- EXPERIMENTS (UUID must use 0-9, a-f only)
-- =====================================================
INSERT INTO experiments (id, title, subject, level, semester, description, objectives, materials, estimated_duration, difficulty, is_published) VALUES
  (
    '00000000-0001-0000-0000-000000000001',
    'Pengenalan Mikroskop dan Preparat Sel',
    'ipa-biologi',
    7,
    1,
    'Praktikum ini bertujuan untuk mengenalkan siswa pada penggunaan mikroskop cahaya serta cara membuat preparat sel sederhana.',
    ARRAY['Mengenal bagian-bagian mikroskop', 'Mampu menggunakan mikroskop dengan benar', 'Membuat preparat sel epithelium', 'Mengamati dan menggambar sel yang terlihat'],
    ARRAY['Mikroskop', 'Kaca pembesar', 'Gelas objek', 'Kaca penutup', 'Pipet tetes', 'Air', 'Daun Elodea'],
    90,
    'easy',
    true
  ),
  (
    '00000000-0001-0000-0000-000000000002',
    'Pengukuran Suhu dan Kalor',
    'ipa-fisika',
    7,
    1,
    'Praktikum untuk memahami konsep suhu, perbedaan suhu dan kalor, serta cara pengukuran suhu menggunakan termometer.',
    ARRAY['Memahami perbedaan suhu dan kalor', 'Mampu menggunakan termometer dengan benar', 'Melakukan pengukuran suhu berbagai benda', 'Menganalisis grafik perubahan suhu'],
    ARRAY['Termometer', 'Gelas kimia', 'Air panas', 'Es batu', 'Pembakar spiritus', 'Statif dan kawat kasa'],
    90,
    'easy',
    true
  ),
  (
    '00000000-0001-0000-0000-000000000003',
    'Reaksi Kimia dan Perubahan Sifat',
    'ipa-kimia',
    7,
    2,
    'Melakukan pengamatan terhadap berbagai jenis reaksi kimia dan perubahan sifat yang terjadi.',
    ARRAY['Mengamati tanda-tanda reaksi kimia', 'Membedakan perubahan fisika dan kimia', 'Menuliskan persamaan reaksi sederhana', 'Menjelaskan faktor yang mempengaruhi reaksi kimia'],
    ARRAY['Gelas kimia', 'Tabung reaksi', 'Pipet tetes', 'Natrium hidroksida (NaOH)', 'Asam klorida (HCl)', 'Kertas lakmus', 'Batu kapur'],
    120,
    'medium',
    true
  ),
  (
    '00000000-0001-0000-0000-000000000004',
    'Pengukuran dengan Neraca Digital',
    'ipa-fisika',
    7,
    1,
    'Praktikum pengukuran massa benda menggunakan neraca digital dengan berbagai tingkat ketelitian.',
    ARRAY['Mampu menggunakan neraca digital dengan benar', 'Mengukur massa berbagai benda', 'Memahami konsep massa dan berat', 'Menerapkan aturan angka penting'],
    ARRAY['Neraca digital', 'Benda-benda ukur (batu, kayu, logam)', 'Gelas kimia', 'Kapas', 'Air'],
    60,
    'easy',
    true
  ),
  (
    '00000000-0001-0000-0000-000000000005',
    'Struktur Tumbuhan',
    'ipa-biologi',
    8,
    1,
    'Mengamati struktur luar dan dalam tumbuhan menggunakan mikroskop dan preparat awetan.',
    ARRAY['Mengenal struktur luar tumbuhan', 'Mengamati jaringan tumbuhan di mikroskop', 'Membandingkan sel tumbuhan dan sel hewan', 'Menyimpulkan hubungan struktur dan fungsi jaringan'],
    ARRAY['Mikroskop', 'Daun Elodea', 'Batang kayu', 'Akar', 'Kaca objek', 'Kaca penutup', 'Pipet tetes', 'Air'],
    90,
    'medium',
    true
  ),
  (
    '00000000-0001-0000-0000-000000000006',
    'Hukum Archimedes dan Hukum Pascal',
    'ipa-fisika',
    8,
    2,
    'Membuktikan Hukum Archimedes tentang gaya apung dan Hukum Pascal tentang tekanan pada fluida.',
    ARRAY['Menunjukkan adanya gaya apung', 'Menentukan besar gaya apung', 'Memahami hubungan antara gaya apung dan berat zat cair yang dipindahkan', 'Menerapkan Hukum Pascal dalam kehidupan'],
    ARRAY['Neraca pegas', 'Beban', 'Gelas berpancuran', 'Gelas ukur', 'Air', 'Minyak goreng', 'Garam dapur'],
    120,
    'medium',
    true
  ),
  (
    '00000000-0001-0000-0000-000000000007',
    'Sistem Respirasi Manusia',
    'ipa-biologi',
    8,
    2,
    'Mengamati model dan simulasi sistem respirasi manusia untuk memahami proses bernapas.',
    ARRAY['Mengenal organ-organ pernapasan manusia', 'Memahami mekanisme inspirasi dan ekspirasi', 'Mengukur kapasitas vital paru-paru', 'Menganalisis faktor yang mempengaruhi laju respirasi'],
    ARRAY['Model respirasi manusia', 'Botol kaca', 'Pipa kaca', 'Balon', 'Selang plastik', 'Alkohol 70%'],
    90,
    'easy',
    true
  ),
  (
    '00000000-0001-0000-0000-000000000008',
    'Listrik Statis dan Dinamis',
    'ipa-fisika',
    9,
    1,
    'Mengkaji fenomena listrik statis melalui penggaris plastik dan memahami rangkaian listrik dinamis.',
    ARRAY['Menunjukkan gejala listrik statis', 'Menjelaskan muatan listrik dan interaksinya', 'Membuat rangkaian listrik seri dan paralel', 'Mengukur kuat arus dan tegangan'],
    ARRAY['Penggaris plastik', 'Kain wool', 'Kertas kecil', 'Elektroskop', 'Baterai', 'Lampu LED', 'Kabel', 'Multimeter'],
    120,
    'medium',
    true
  ),
  (
    '00000000-0001-0000-0000-000000000009',
    'Klasifikasi Materi dan Perubahannya',
    'ipa-kimia',
    9,
    1,
    'Melakukan klasifikasi materi berdasarkan sifat dan membuktikan berbagai perubahan materi.',
    ARRAY['Mengklasifikasikan materi berdasarkan wujud', 'Membedakan unsur, senyawa, dan campuran', 'Menunjukkan perubahan fisika dan kimia', 'Memahami pemisahan campuran'],
    ARRAY['Air', 'Garam', 'Pasir', 'Minyak goreng', 'Alkohol', 'Kertas saring', 'Gelas kimia', 'Pipet tetes'],
    90,
    'easy',
    true
  ),
  (
    '00000000-0001-0000-0000-000000000010',
    'Sistem Reproduksi Manusia',
    'ipa-biologi',
    9,
    2,
    'Mengamati model sistem reproduksi manusia dan memahami proses reproduksi.',
    ARRAY['Mengenal organ reproduksi pria dan wanita', 'Memahami proses fertilisasi', 'Menjelaskan tahapan perkembangan embrio', 'Memahami gangguan sistem reproduksi'],
    ARRAY['Model anatomi sistem reproduksi manusia', 'Gambar/poster organ reproduksi', 'OHT/Slide presentasi'],
    60,
    'easy',
    true
  );

-- =====================================================
-- LAB SESSIONS (UUID must use 0-9, a-f only)
-- =====================================================
INSERT INTO lab_sessions (id, experiment_id, class_id, scheduled_date, scheduled_time_start, scheduled_time_end, location, status) VALUES
  ('80000000-0001-0000-0000-000000000001', '00000000-0001-0000-0000-000000000001', 'a1000000-0001-0000-0000-000000000001', CURRENT_DATE + 7, '08:00', '09:30', 'Laboratorium IPA 1', 'scheduled'),
  ('80000000-0001-0000-0000-000000000002', '00000000-0001-0000-0000-000000000002', 'a1000000-0001-0000-0000-000000000001', CURRENT_DATE + 7, '10:00', '11:30', 'Laboratorium IPA 1', 'scheduled'),
  ('80000000-0001-0000-0000-000000000003', '00000000-0001-0000-0000-000000000003', 'a1000000-0001-0000-0000-000000000003', CURRENT_DATE + 8, '13:00', '15:00', 'Laboratorium IPA 2', 'scheduled'),
  ('80000000-0001-0000-0000-000000000004', '00000000-0001-0000-0000-000000000005', 'a1000000-0001-0000-0000-000000000004', CURRENT_DATE + 10, '08:00', '09:30', 'Laboratorium IPA 1', 'scheduled');

-- =====================================================
-- NOTES
-- =====================================================
-- Untuk testing, buat user manual di Supabase Dashboard > Authentication
-- Setelah user dibuat, update role di tabel profiles sesuai kebutuhan
