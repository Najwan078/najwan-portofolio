export type Lang = 'id' | 'en';

export type BioSegment = { text: string; h: boolean };

export const t = {
  id: {
    nav: {
      about: 'Tentang',
      projects: 'Projects',
      caseStudies: 'Studi Kasus',
      skills: 'Skills',
      services: 'Layanan',
      contact: 'Kontak',
    },
    hero: {
      roles: ['WEB DEVELOPER', 'MAHASISWA TEKNIK INFORMATIKA', 'FRONTEND & FULLSTACK'],
      desc: 'Saya merancang dan membangun website dari landing page sederhana sampai sistem berbasis database dengan fondasi teknik yang rapi',
      cta: { contact: 'Hubungi Saya', projects: 'Lihat Projects', cv: 'Lihat CV' },
      stats: { projects: 'Project Selesai', freelance: 'Studi Kasus', semester: 'Semester Kuliah' },
    },
    introDoor: {
      clickToEnter: 'KLIK UNTUK MASUK',
      skip: 'lewati',
    },
    about: {
      heading1: 'Mahasiswa Teknik Informatika & Web Developer',
      bio: [
        [
          { text: 'Saya ', h: false },
          { text: 'Muhammad Najwan Pratomo', h: true },
          { text: ', mahasiswa ', h: false },
          { text: 'Teknik Informatika di Universitas Pamulang', h: true },
          { text: ', semester 5, dengan fokus pada pengembangan web dan pemrograman berbasis data. Saya memiliki ketertarikan yang kuat pada teknologi, terutama dalam membangun aplikasi web yang efisien dan user-friendly.', h: false },
        ],
        [
          { text: 'Sebelum masuk dunia teknologi, saya bekerja di bidang ', h: false },
          { text: 'F&B dan manufaktur', h: true },
          { text: ', pengalaman yang membentuk kebiasaan kerja teliti dan disiplin terhadap SOP, yang sekarang saya bawa ke pengembangan software.', h: false },
        ],
        [
          { text: 'Saat ini saya aktif mengembangkan ', h: false },
          { text: 'proyek mandiri, proyek kampus, dan simulasi kebutuhan nyata', h: true },
          { text: ', mulai dari landing page interaktif sampai sistem berbasis database dan dashboard web.', h: false },
        ],
      ] as BioSegment[][],
      facts: [
        { label: 'semester 5', value: 'Universitas Pamulang' },
        { label: 'background', value: 'F&B ke Tech' },
        { label: 'fokus', value: 'Proyek Mandiri & Kampus' },
      ],
      heading2: 'Cara Saya Kerja',
      sub2: 'Empat prinsip yang saya pegang di setiap project, dari yang kecil sampai yang paling kompleks.',
      principles: [
        { label: 'Kode', detail: 'Terstruktur, mudah dibaca, dan gampang di maintain jangka panjang.' },
        { label: 'Detail-Oriented', detail: 'Kebiasaan dari kerja SOP ketat, teliti di setiap langkah pengerjaan.' },
        { label: 'Deadline', detail: 'Terbiasa kerja cepat dan tetap presisi di bawah tekanan waktu.' },
        { label: 'Terus Belajar', detail: 'Aktif eksplorasi tools dan teknik baru, termasuk AI & prompt engineering.' },
      ],
      educationTitle: 'Pendidikan',
      education: [
        { school: 'Universitas Pamulang', program: 'S1 Teknik Informatika', period: '2025 – sekarang' },
        { school: 'SMAN 4 Kota Tangerang', program: 'SMA Jurusan IPS', period: '2018 – 2021' },
      ],
      certificatesTitle: 'Sertifikat & Short Course',
      certificateGroups: [
        {
          id: 'sertifikat',
          label: 'Sertifikat',
          items: [
            {
              label: 'Sertifikat 5 Juni 2025',
              sublabel: 'Dokumen PDF',
              href: '/sertifikat/Sertifikat%205%20Juni%202025.pdf',
            },
            {
              label: 'Sertifikat 18 Desember 2025',
              sublabel: 'Dokumen PDF',
              href: '/sertifikat/Sertifikat%2018%20Desember%202025.pdf',
            },
            {
              label: 'Sertifikat 11 Juni 2026',
              sublabel: 'Dokumen PDF',
              href: '/sertifikat/Sertifikat%2011%20Juni%202026.pdf',
            },
            {
              label: 'Sertifikat 25 November 2026',
              sublabel: 'Dokumen PDF',
              href: '/sertifikat/Sertifikat%2025%20November%202026.pdf',
            },
            {
              label: 'Dicoding — Pemrograman Web',
              sublabel: 'Dokumen PDF',
              href: '/sertifikat/Sertifikat%20Dicoding%20Pemrograman%20Web.pdf',
            },
            {
              label: 'Dicoding — Pemrograman Java',
              sublabel: 'Dokumen PDF',
              href: '/sertifikat/Sertifikat%20Dicoding%20Pemrograman%20Java.pdf',
            },
            {
              label: 'Dicoding — Introduction to Financial Literacy',
              sublabel: 'Dokumen PDF',
              href: '/sertifikat/Sertifikat%20Dicoding%20Introduction%20to%20Financial%20Literacy.pdf',
            },
          ],
        },
        {
          id: 'short-course',
          label: 'Short Course',
          items: [
            {
              label: 'Short Course 12–16 Januari 2026',
              sublabel: 'Dokumen PDF',
              href: '/sertifikat/Short%20Course%2012-16%20Januari%202026.pdf',
            },
            {
              label: 'Short Course 6–9 Juni 2026',
              sublabel: 'Dokumen PDF',
              href: '/sertifikat/Short%20Course%206-9%20Juni%202026.pdf',
            },
          ],
        },
      ],
    },
    caseStudies: {
      heading: 'Studi Kasus',
      desc: 'Empat studi kasus ini dibangun sebagai simulasi kebutuhan bisnis, komunitas, akademik, dan cloud computing nyata, bukan sekadar demo template.',
      tag: 'studi kasus',
      labels: { problem: 'masalah', solution: 'solusi', outcome: 'hasil' },
      cta: 'Lihat Live Demo',
      cases: [
        {
          title: 'BrewCraft: Coffee Shop Website',
          problem: 'Banyak UMKM F&B skala kecil belum punya website sendiri, cuma mengandalkan Instagram dan WhatsApp. Calon pelanggan baru jadi sulit lihat menu lengkap atau kenal profil bisnisnya sebelum datang langsung.',
          solution: 'Sebagai simulasi kebutuhan itu, aku bangun website interaktif lengkap dengan menu berkategori, filter produk, galeri proses dari kebun ke cangkir, dan form pemesanan.',
          outcome: 'Project ini jadi contoh nyata kemampuanku membangun etalase digital untuk bisnis F&B dari struktur, desain, sampai interaksi frontendnya.',
          liveUrl: 'https://brewcraft-coffe.netlify.app',
        },
        {
          title: 'Masjid An-Nadzom: Sistem Manajemen Digital',
          problem: 'Di banyak masjid, informasi jadwal sholat dan jadwal Jumat masih disampaikan manual lewat papan tulis atau pengumuman langsung. Jamaah yang tidak sempat hadir jadi ketinggalan info.',
          solution: "Saya bangun sistem digital dengan jadwal sholat & Jumat otomatis, informasi hari raya, dan fitur baca Al-Qur'an online, semua bisa diakses dari HP kapan saja.",
          outcome: 'Project ini jadi contoh sistem full-stack (Django + CSS) yang siap dipakai masjid atau organisasi mana pun yang butuh solusi serupa.',
          liveUrl: 'https://masjid-annadzom.vercel.app',
        },
        {
          title: 'OmniPlay: Cloud Gaming & Computing Launcher',
          problem: 'Pengguna yang membutuhkan akses cepat ke sesi cloud gaming maupun lingkungan cloud computing sering harus berpindah-pindah antar beberapa tools terpisah tanpa satu dashboard terpusat.',
          solution: 'Saya merancang launcher dan dashboard berbasis web dengan React, TypeScript, dan Vercel yang menyatukan alur autentikasi, navigasi layanan, dan status akses dalam satu antarmuka.',
          outcome: 'Menjadi prototipe antarmuka cloud launcher yang siap dikembangkan lebih lanjut dengan integrasi orkestrasi sesi jarak jauh.',
          liveUrl: 'https://omniplay-app.vercel.app/login',
        },
        {
          title: 'TechNova University: Sistem Manajemen Mahasiswa',
          problem: 'Pengelolaan data mahasiswa, jadwal akademik, dan monitoring performa sering tersebar di banyak spreadsheet sehingga menyulitkan staf maupun mahasiswa mencari informasi secara cepat.',
          solution: 'Saya membangun sistem manajemen mahasiswa full-stack (React, TypeScript, Flask, Python) lengkap dengan dashboard analitik Recharts, kalender akademik, chatbot AI, dan visualisasi algoritma sorting/searching.',
          outcome: 'Memudahkan pemantauan data akademik secara terpusat sekaligus memperlihatkan integrasi frontend interaktif dengan backend Python.',
          liveUrl: 'https://project-tech-nova-web-bnn4.vercel.app',
        },
      ],
    },
    skills: { heading: 'Skills & Technologies' },
    projects: {
      heading: 'Projects',
      desc: 'Dari sistem akademik, Landing page, website bisnis, sampai platform komunitas.',
      liveDemo: 'Live Demo',
      sourceCode: 'Source Code',
    },
    services: {
      heading: 'Layanan yang saya tawarkan',
      desc: 'Jasa pembuatan landing page, website dan aplikasi. Cocok untuk UMKM, organisasi, sekolah, dan tim.',
      badge: 'populer',
      cta: 'Pilih Paket',
    },
    contact: {
      heading: 'Punya kebutuhan',
      headingHighlight: 'website',
      headingEnd: '?',
      desc: 'Cocok untuk UMKM, masjid/organisasi, sekolah kecil, atau tim yang butuh tools internal. Mari berdiskusi dulu, gratis.',
      success: {
        title: 'Email terkirim! \ud83c\udf89',
        desc: 'Terima kasih! Saya akan membalas secepatnya.',
        again: 'Kirim pesan lain',
      },
      form: { name: 'Nama kamu *', email: 'Email kamu *', message: 'Ceritakan kebutuhan website anda... *' },
      send: 'Kirim Email',
      sending: 'Mengirim...',
      whatsapp: 'Kirim via WhatsApp',
      errors: {
        required: 'Nama, email, dan pesan wajib diisi.',
        email: 'Format email tidak valid.',
        generic: 'Terjadi kesalahan. Coba lagi.',
        server: 'Gagal mengirim.',
      },
      waPrefix: 'Halo Najwan, nama saya ',
      waMid: '. ',
      waDefault: 'Saya ingin konsultasi soal website.',
    },
    footer: { label: 'Portofolio' },
  },
  en: {
    nav: {
      about: 'About',
      projects: 'Projects',
      caseStudies: 'Case Studies',
      skills: 'Skills',
      services: 'Services',
      contact: 'Contact',
    },
    hero: {
      roles: ['WEB DEVELOPER', 'INFORMATICS STUDENT', 'FRONTEND & FULLSTACK'],
      desc: 'I design and build websites from simple landing pages to database-powered systems with a solid technical foundation',
      cta: { contact: 'Contact Me', projects: 'View Projects', cv: 'View CV' },
      stats: { projects: 'Projects Built', freelance: 'Case Studies', semester: 'Semester' },
    },
    introDoor: {
      clickToEnter: 'CLICK TO ENTER',
      skip: 'skip',
    },
    about: {
      heading1: 'Informatics Student & Web Developer',
      bio: [
        [
          { text: 'I am ', h: false },
          { text: 'Muhammad Najwan Pratomo', h: true },
          { text: ', an Informatics Engineering student at ', h: false },
          { text: 'Universitas Pamulang', h: true },
          { text: ', 5th semester, with a focus on web development and data-driven programming. I have a strong passion for technology, particularly in building efficient and user-friendly web applications.', h: false },
        ],
        [
          { text: 'Before entering the tech world, I worked in the ', h: false },
          { text: 'F&B and manufacturing industries', h: true },
          { text: ' \u2014 an experience that shaped my meticulous work habits and strict adherence to SOPs, which I now bring to software development.', h: false },
        ],
        [
          { text: 'I am currently focused on building ', h: false },
          { text: 'self-initiated projects, academic systems, and real-world simulations', h: true },
          { text: ', ranging from interactive landing pages to database-driven web dashboards.', h: false },
        ],
      ] as BioSegment[][],
      facts: [
        { label: 'semester 5', value: 'Universitas Pamulang' },
        { label: 'background', value: 'F&B to Tech' },
        { label: 'focus', value: 'Self-Initiated & Academic' },
      ],
      heading2: 'How I Work',
      sub2: 'Four principles I uphold in every project, from the smallest to the most complex.',
      principles: [
        { label: 'Clean Code', detail: 'Structured, readable, and easy to maintain in the long run.' },
        { label: 'Detail-Oriented', detail: 'A habit built from strict SOP environments, careful at every step.' },
        { label: 'On-Time Delivery', detail: 'Used to working fast while staying precise under time pressure.' },
        { label: 'Always Learning', detail: 'Actively exploring new tools and techniques, including AI & prompt engineering.' },
      ],
      educationTitle: 'Education',
      education: [
        { school: 'Universitas Pamulang', program: 'B.Sc. in Informatics Engineering', period: '2025 – present' },
        { school: 'SMAN 4 Kota Tangerang', program: 'High School (Social Sciences)', period: '2018 – 2021' },
      ],
      certificatesTitle: 'Certificates & Short Courses',
      certificateGroups: [
        {
          id: 'sertifikat',
          label: 'Certificates',
          items: [
            {
              label: 'Certificate — June 5, 2025',
              sublabel: 'PDF Document',
              href: '/sertifikat/Sertifikat%205%20Juni%202025.pdf',
            },
            {
              label: 'Certificate — December 18, 2025',
              sublabel: 'PDF Document',
              href: '/sertifikat/Sertifikat%2018%20Desember%202025.pdf',
            },
            {
              label: 'Certificate — June 11, 2026',
              sublabel: 'PDF Document',
              href: '/sertifikat/Sertifikat%2011%20Juni%202026.pdf',
            },
            {
              label: 'Certificate — November 25, 2026',
              sublabel: 'PDF Document',
              href: '/sertifikat/Sertifikat%2025%20November%202026.pdf',
            },
            {
              label: 'Dicoding — Web Programming',
              sublabel: 'PDF Document',
              href: '/sertifikat/Sertifikat%20Dicoding%20Pemrograman%20Web.pdf',
            },
            {
              label: 'Dicoding — Java Programming',
              sublabel: 'PDF Document',
              href: '/sertifikat/Sertifikat%20Dicoding%20Pemrograman%20Java.pdf',
            },
            {
              label: 'Dicoding — Introduction to Financial Literacy',
              sublabel: 'PDF Document',
              href: '/sertifikat/Sertifikat%20Dicoding%20Introduction%20to%20Financial%20Literacy.pdf',
            },
          ],
        },
        {
          id: 'short-course',
          label: 'Short Course',
          items: [
            {
              label: 'Short Course — Jan 12–16, 2026',
              sublabel: 'PDF Document',
              href: '/sertifikat/Short%20Course%2012-16%20Januari%202026.pdf',
            },
            {
              label: 'Short Course — June 6–9, 2026',
              sublabel: 'PDF Document',
              href: '/sertifikat/Short%20Course%206-9%20Juni%202026.pdf',
            },
          ],
        },
      ],
    },
    caseStudies: {
      heading: 'Case Studies',
      desc: 'These four case studies were built to simulate real business, community, academic, and cloud computing needs, not just template demos.',
      tag: 'case study',
      labels: { problem: 'problem', solution: 'solution', outcome: 'outcome' },
      cta: 'View Live Demo',
      cases: [
        {
          title: 'BrewCraft: Coffee Shop Website',
          problem: 'Many small F&B businesses rely solely on Instagram and WhatsApp without a proper website. Potential customers struggle to see the full menu or learn about the business before visiting.',
          solution: 'I built an interactive website featuring a categorized menu, product filters, a farm-to-cup gallery, and an order form, simulating a real digital storefront.',
          outcome: 'This project demonstrates my ability to build a complete digital storefront for F&B businesses, from structure and design to frontend interactions.',
          liveUrl: 'https://brewcraft-coffe.netlify.app',
        },
        {
          title: 'Masjid An-Nadzom: Digital Management System',
          problem: 'In many mosques, prayer schedules and Friday sermon info are still shared manually via blackboards or announcements. Members who miss attendance end up missing important updates.',
          solution: "I built a digital system with automatic prayer & Friday schedules, holiday information, and online Quran reading, all accessible from a smartphone anytime.",
          outcome: 'This project demonstrates a full-stack system (Django + CSS) ready to be used by any mosque or organization needing a similar solution.',
          liveUrl: 'https://masjid-annadzom.vercel.app',
        },
        {
          title: 'OmniPlay: Cloud Gaming & Computing Launcher',
          problem: 'Users who need quick access to cloud gaming sessions and cloud computing environments often switch between separate tools with no unified dashboard.',
          solution: 'I designed a web-based launcher and dashboard using React, TypeScript, and Vercel that unifies authentication flow, service navigation, and access status in one interface.',
          outcome: 'Serves as a working cloud launcher interface ready for further integration with remote session orchestration.',
          liveUrl: 'https://omniplay-app.vercel.app/login',
        },
        {
          title: 'TechNova University: Student Management System',
          problem: 'Student records, academic schedules, and performance tracking are often scattered across spreadsheets, making it hard for staff and students to find information quickly.',
          solution: 'I built a full-stack student management system (React, TypeScript, Flask, Python) with a Recharts analytics dashboard, academic calendar, AI chatbot, and real-time sorting/searching algorithm visualizations.',
          outcome: 'Centralizes academic monitoring and demonstrates integrating an interactive React frontend with a Python backend.',
          liveUrl: 'https://project-tech-nova-web-bnn4.vercel.app',
        },
      ],
    },
    skills: { heading: 'Skills & Technologies' },
    projects: {
      heading: 'Projects',
      desc: 'From academic systems, landing pages, and business websites to community platforms.',
      liveDemo: 'Live Demo',
      sourceCode: 'Source Code',
    },
    services: {
      heading: 'Services I Offer',
      desc: 'Landing page, website and web application development. Perfect for small businesses, organizations, schools, and teams.',
      badge: 'popular',
      cta: 'Choose Plan',
    },
    contact: {
      heading: 'Need a',
      headingHighlight: 'website',
      headingEnd: '?',
      desc: "Perfect for small businesses, mosques/organizations, small schools, or teams that need internal tools. Let's discuss first, for free.",
      success: {
        title: 'Email sent! \ud83c\udf89',
        desc: "Thank you! I'll reply as soon as possible.",
        again: 'Send another message',
      },
      form: { name: 'Your name *', email: 'Your email *', message: 'Tell me about your website needs... *' },
      send: 'Send Email',
      sending: 'Sending...',
      whatsapp: 'Send via WhatsApp',
      errors: {
        required: 'Name, email, and message are required.',
        email: 'Invalid email format.',
        generic: 'An error occurred. Please try again.',
        server: 'Failed to send.',
      },
      waPrefix: 'Hi Najwan, my name is ',
      waMid: '. ',
      waDefault: 'I would like to discuss a website project.',
    },
    footer: { label: 'Portfolio' },
  },
};
