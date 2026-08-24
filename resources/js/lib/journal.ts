export type JournalArticle = {
    slug: string;
    title: string;
    category: string;
    date: string;
    readTime: string;
    image: string;
    excerpt: string;
    body: string[];
};

export const journalArticles: JournalArticle[] = [
    {
        slug: 'why-checks-keep-coming-back',
        title: 'Mengapa motif kotak selalu kembali',
        category: 'Perspektif',
        date: '06.08.26',
        readTime: '4 menit baca',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200&q=80&auto=format&fit=crop',
        excerpt:
            'Pola dengan ritme yang akrab, namun tetap memiliki ruang untuk terus berubah.',
        body: [
            'Motif kotak sebenarnya tidak pernah pergi. Ia berpindah dari seragam sekolah ke pasar Minggu, dari foto lama ke lemari pakaian baru, membawa kenangan tanpa terjebak di masa lalu.',
            'Keseimbanganlah yang membuat pola ini tetap hidup. Kisi-kisinya memberi struktur pada pakaian, sementara warna dan skalanya memberi ruang untuk kepribadian. Motif kotak bisa tenang, berani, tegas, atau lembut—bahkan keempatnya sekaligus dalam satu kemeja.',
            'Di Texart, kami terus kembali pada keseimbangan itu. Tujuannya bukan membuat pola yang sempurna, melainkan pola yang terasa tepat saat Anda menjalani hari biasa.',
        ],
    },
    {
        slug: 'the-making-of-a-softer-shirt',
        title: 'Proses membuat kemeja yang lebih lembut',
        category: 'Di balik jahitan',
        date: '29.07.26',
        readTime: '5 menit baca',
        image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=1200&q=80&auto=format&fit=crop',
        excerpt:
            'Dari katun combed hingga lipatan terakhir, kelembutan lahir dari serangkaian keputusan kecil.',
        body: [
            'Kemeja yang nyaman bukan hasil dari satu trik besar. Ia lahir dari ratusan keputusan kecil sebelum kemeja itu sampai ke lemari pakaian.',
            'Kami memulai dengan katun combed karena rasa kain penting sejak sentuhan pertama. Lalu kami memberi ruang agar kain bernapas, membentuk siluet santai, dan menjaga penyelesaian tetap rapi agar tahan dipakai berulang kali.',
            'Hasil akhirnya harus terasa ringan. Tidak berlebihan dan tidak terlalu ditata—cukup bagus sehingga Anda ingin memakainya lagi besok.',
        ],
    },
    {
        slug: 'a-colour-story-green-after-rain',
        title: 'Cerita warna: hijau setelah hujan',
        category: 'Catatan warna',
        date: '18.07.26',
        readTime: '3 menit baca',
        image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=1200&q=80&auto=format&fit=crop',
        excerpt:
            'Sage, lumut, dan kilasan lime yang membuat palet tenang terasa hidup.',
        body: [
            'Warna hijau terbaik tidak langsung mencolok. Ia hadir seperti lanskap setelah hujan—lembut di tepi, dalam di tengah, dan lebih cerah saat terkena cahaya.',
            'Untuk pilihan ini, kami memadukan sage dan lumut lembut dengan kilasan lime cerah. Kontrasnya membuat palet tidak terasa terlalu serius dan memberi energi baru pada motif kotak yang akrab.',
            'Kenakan warna tenang saat Anda ingin menyatu dengan hari. Tambahkan warna cerah saat Anda ingin hari memperhatikan Anda.',
        ],
    },
    {
        slug: 'five-ways-to-wear-a-check',
        title: 'Lima cara memakai motif kotak',
        category: 'Cara memakainya',
        date: '04.07.26',
        readTime: '6 menit baca',
        image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=1200&q=80&auto=format&fit=crop',
        excerpt:
            'Panduan sederhana agar motif favorit Anda bisa dikenakan dalam lebih banyak kesempatan.',
        body: [
            'Mulai dari cara paling mudah: kenakan kemeja terbuka di atas kaus polos. Lapisan ini terlihat jelas dan membiarkan motif kotak menjadi pusat perhatian tanpa membuat seluruh pakaian saling bersaing.',
            'Untuk gaya yang lebih rapi, masukkan kemeja ke celana santai dan pertahankan warna keseluruhan tetap senada. Atau pilih sebaliknya—gulung lengan, biarkan ujung kemeja terurai, dan hadirkan suasana akhir pekan.',
            'Aturan terakhir adalah yang termudah: ulangi salah satu warna motif kotak di bagian lain. Sepatu, tas, atau aksesori kecil sudah cukup untuk membuat keseluruhan tampak disengaja.',
        ],
    },
];
