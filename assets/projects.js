// ============================================================
// Daftar project Ahmad Wijaya.
// Tambah project baru dengan copy-paste satu objek di bawah.
// Field "links" boleh dikosongkan ("") kalau belum ada.
// ============================================================

const PROJECTS = [
  {
    title: "Oxymeter IoT",
    year: "2026",
    description:
      "Alat oximeter dengan pemantauan berbasis IoT. Mencakup firmware Arduino, dashboard website, serta desain PCB dan skematik.",
    details:
      "Project ini menggabungkan pembacaan sensor oximeter dengan pengiriman data ke website pemantauan. Repo memuat firmware Arduino di folder code/arduino, kode website di code/website, serta desain PCB dan skematik.",
    tags: ["IoT", "Embedded", "PCB", "Web"],
    images: [
      "https://raw.githubusercontent.com/awijayate98/oxymeter-IOT/HEAD/Screenshot1.png",
      "https://raw.githubusercontent.com/awijayate98/oxymeter-IOT/HEAD/Screenshot2.png",
      "https://raw.githubusercontent.com/awijayate98/oxymeter-IOT/HEAD/Screenshot3.png",
    ],
    links: {
      paper: "",
      code: "https://github.com/awijayate98/oxymeter-IOT",
      demo: "",
    },
  },
  {
    title: "Monitoring Penggunaan Listrik",
    year: "2023",
    description:
      "Sistem monitoring konsumsi listrik berbasis IoT dengan firmware Arduino, dashboard pemantauan, serta desain PCB dan skematik.",
    details:
      "Sistem memantau penggunaan listrik dan menampilkan datanya untuk observasi. Repo berisi firmware Arduino (.ino), dokumentasi hasil pengujian, serta desain PCB dan skematik.",
    tags: ["IoT", "Monitoring", "Arduino", "PCB"],
    images: [
      "https://raw.githubusercontent.com/awijayate98/monitoring_penggunaan_listrik/HEAD/image1.jpg",
      "https://raw.githubusercontent.com/awijayate98/monitoring_penggunaan_listrik/HEAD/image2.jpg",
      "https://raw.githubusercontent.com/awijayate98/monitoring_penggunaan_listrik/HEAD/image3.png",
    ],
    links: {
      paper: "",
      code: "https://github.com/awijayate98/monitoring_penggunaan_listrik",
      demo: "",
    },
  },
  {
    title: "Monitoring Kebocoran Arus",
    year: "2023",
    description:
      "Sistem untuk memantau dan mendeteksi kebocoran arus listrik, dilengkapi firmware monitoring dan dokumentasi pengujian.",
    details:
      "Eksperimen untuk memantau dan mendeteksi kebocoran arus listrik. Repo memuat kode monitoring di folder code (energy dan main) serta foto dokumentasi pengujian.",
    tags: ["IoT", "Monitoring", "Sensor", "Energi"],
    images: [
      "https://raw.githubusercontent.com/awijayate98/monitoring-kebocoran-arus/HEAD/photo_2022-08-14_06-23-03.jpg",
      "https://raw.githubusercontent.com/awijayate98/monitoring-kebocoran-arus/HEAD/photo_2023-04-27_04-50-18.jpg",
    ],
    links: {
      paper: "",
      code: "https://github.com/awijayate98/monitoring-kebocoran-arus",
      demo: "",
    },
  },
  {
    title: "Monitoring Cuaca dengan Ubidots",
    year: "2023",
    description:
      "Stasiun pemantau cuaca berbasis IoT yang mengirim data sensor ke dashboard Ubidots, lengkap dengan firmware Arduino dan desain PCB.",
    details:
      "Stasiun pemantau cuaca yang mengirim data sensor ke platform Ubidots untuk divisualisasikan. Tersedia firmware Arduino, gambar hasil pengujian, dan desain PCB.",
    tags: ["IoT", "Cuaca", "Ubidots", "Arduino"],
    images: [
      "https://raw.githubusercontent.com/awijayate98/monitoring-cuaca-with-ubidots/HEAD/image1.png",
      "https://raw.githubusercontent.com/awijayate98/monitoring-cuaca-with-ubidots/HEAD/image2.png",
      "https://raw.githubusercontent.com/awijayate98/monitoring-cuaca-with-ubidots/HEAD/image3.jpg",
    ],
    links: {
      paper: "",
      code: "https://github.com/awijayate98/monitoring-cuaca-with-ubidots",
      demo: "",
    },
  },
  {
    title: "Absensi IoT Telegram",
    year: "2023",
    description:
      "Sistem absensi berbasis ESP32 dan RFID yang terintegrasi dengan database, notifikasi Telegram, serta tampilan web.",
    details:
      "Sistem absensi berbasis ESP32 dan RFID yang terintegrasi dengan database. Notifikasi Telegram dikirim saat ada data member baru maupun saat tap absen, dan datanya dapat dilihat lewat tampilan web.",
    tags: ["ESP32", "RFID", "IoT", "Telegram", "Web"],
    images: [
      "https://raw.githubusercontent.com/awijayate98/absen-iot-telegram/HEAD/Screenshot%20.png",
    ],
    links: {
      paper: "",
      code: "https://github.com/awijayate98/absen-iot-telegram",
      demo: "",
    },
  },
  {
    title: "Conveyor Barcode Recode Database",
    year: "2023",
    description:
      "Sistem conveyor pemindai barcode berbasis ESP32 yang terhubung ke database dan antarmuka web, dilengkapi desain PCB.",
    details:
      "Conveyor dengan pemindai barcode berbasis ESP32 yang mencatat dan mengubah data ke database, dilengkapi antarmuka web, desain PCB, dan dokumentasi screenshot.",
    tags: ["ESP32", "Barcode", "Database", "Web"],
    images: [
      "https://raw.githubusercontent.com/awijayate98/Conveyor-Barcode-Recode-Database/HEAD/Screenshot%201.png",
      "https://raw.githubusercontent.com/awijayate98/Conveyor-Barcode-Recode-Database/HEAD/Screenshot2.png",
      "https://raw.githubusercontent.com/awijayate98/Conveyor-Barcode-Recode-Database/HEAD/Screenshot3.png",
    ],
    links: {
      paper: "",
      code: "https://github.com/awijayate98/Conveyor-Barcode-Recode-Database",
      demo: "",
    },
  },
];
