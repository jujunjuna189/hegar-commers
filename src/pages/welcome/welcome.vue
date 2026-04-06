<template>
    <Layout>
        <div class="font-sans text-gray-800">
            <!-- Hero Section -->
            <section class="relative py-10 pt-40 md:py-20 md:pt-40 md:pb-20 overflow-hidden">
                <!-- Kotak-kotak background -->
                <div class="absolute inset-0 bg-[repeating-linear-gradient(0deg,#00000010_0px,#00000010_1px,transparent_1px,transparent_30px),repeating-linear-gradient(90deg,#00000010_0px,#00000010_1px,transparent_1px,transparent_30px)] backdrop-blur-[1px] mix-blend-multiply"></div>

                <!-- Konten -->
                <div class="relative max-w-7xl mx-auto px-5 md:px-6">
                    <h3 class="uppercase text-sm tracking-widest">Apa Yang Kami Punya</h3>
                    <h1 class="text-3xl md:text-5xl font-bold mt-2">Produk Unggulan Kami</h1>
                </div>
            </section>
            <section class="bg-gray-100">
                <div class="max-w-7xl mx-auto px-5 md:px-6 flex flex-wrap md:gap-10">
                    <div class="py-4">
                        <p class="font-semibold text-[#005751]">JAM OPERASIONAL</p>
                        <div class="mt-1 text-sm">
                            <p><span class="font-semibold">Hari :</span> Senin - Minggu</p>
                            <p><span class="font-semibold">Jam :</span> 04:00 AM - 21:00 PM</p>
                        </div>
                    </div>
                    <div class="py-4">
                        <p class="font-semibold text-[#005751]">KONTAK</p>
                        <div class="mt-1 text-sm">
                            <p class="flex flex-wrap gap-1 md:gap-2"><span class="font-semibold">No.WA :</span> <span>0853-5375-8918</span></p>
                            <p class="flex flex-wrap gap-1 md:gap-2"><span class="font-semibold">Alamat :</span> <span>R957+9MH, Kawali, Ciamis Regency, West Java 46253</span></p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Products Section -->
            <section class="max-w-7xl mx-auto py-12 px-5 md:px-6">
                <p class="font-semibold text-2xl">Produk Tersedia</p>
                <!-- Product Grid -->
                <div class="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mt-5">
                    <div v-for="(product, index) in products" :key="index" class="bg-white border-2 border-stone-300 border-dashed hover:border-solid rounded-2xl md:rounded-4xl p-2 md:p-5 flex flex-col items-center hover:shadow-lg transition">
                        <img :src="product.image_url" :alt="product.name" class="rounded-2xl md:rounded-4xl aspect-square object-cover" />
                        <h3 class="my-3 font-semibold text-center text-xs md:text-lg text-gray-600 uppercase">{{ product.name }}</h3>
                    </div>
                </div>
            </section>

            <!-- Proses Produksi -->
            <section class="py-5 md:py-10">
                <div class="max-w-7xl mx-auto px-5 md:px-6">
                    <div class="bg-gray-200 rounded-2xl p-5 md:p-10">
                        <h2 class="text-[#005751] font-bold uppercase">Proses</h2>
                        <h3 class="text-xl md:text-3xl font-bold mb-6">Pengiriman & Penjemputan</h3>
                        <p class="max-w-3xl">
                            Untuk memberikan kemudahan, kami menyediakan layanan:
                        </p>
                        <ul class="mb-5 list-disc ml-5 text-sm md:text-base">
                            <li>Pengantaran ke berbagai kota dengan pengiriman cepat dan aman.</li>
                            <li>Jika lokasi pengiriman cukup jauh, minimal pembelian diberlakukan.</li>
                            <li>Anda juga bisa menjemput pesanan langsung di tempat kami.</li>
                        </ul>
                    </div>
                </div>
            </section>

            <!-- CTA Section -->
            <section class="py-5 md:py-10">
                <div class="max-w-7xl mx-auto px-5 md:px-6">
                    <div class="bg-[#005751] text-white rounded-2xl p-5 md:p-10">
                        <h2 class="text-xl md:text-3xl font-bold mb-3">
                            Saatnya Bertindak! Wujudkan Penawaran Spesial Terbaik untuk Bisnis Anda Sekarang!
                        </h2>
                        <p class="mb-6 max-w-2xl text-sm md:text-base">
                            Pastikan Anda mendapatkan produk unggulan kami dengan harga terbaik. Hubungi kami sekarang dan dapatkan
                            penawaran spesial untuk kebutuhan Anda!
                        </p>
                        <a :href="redirectTo.wa()" target="_blank" class="bg-[#FFD634] hover:bg-gray-200 text-gray-900 px-6 py-3 rounded-full font-semibold">
                            Hubungi Kami
                        </a>
                    </div>
                </div>
            </section>

            <!-- Footer -->
            <footer class="bg-gray-100 text-gray-700 py-10 md:px-6">
                <div class="max-w-7xl px-5 md:px-6 mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <h4 class="font-bold mb-3">TOKO HEGAR</h4>
                        <p>Distributor bahan segar.</p>
                        <p class="mt-3">Telepon: 0853-5375-8918</p>
                        <p>WhatsApp: 0853-5375-8918</p>
                        <p class="mt-3">R957+9MH, Kawali, Ciamis Regency, West Java 46253</p>
                    </div>


                    <div>
                        <h4 class="font-bold mb-3">Produk</h4>
                        <ul class="space-y-1">
                            <li>Ayam Potong</li>
                            <li>Ayam Siap Konsumsi</li>
                            <li>Bibit Ikan</li>
                            <li>Ikan Konsumsi</li>
                        </ul>
                    </div>


                    <div>
                        <h4 class="font-bold mb-3">Ikuti Kami</h4>
                        <div class="flex space-x-4">
                            <a href="#" class="hover:text-red-900">Facebook</a>
                            <a href="#" class="hover:text-red-900">Instagram</a>
                            <a href="#" class="hover:text-red-900">YouTube</a>
                        </div>
                    </div>
                </div>


                <div class="text-center px-6 mt-10 text-sm text-gray-500">
                    &copy; TOKO HEGAR. Hak Cipta Dilindungi. Dibuat Oleh: <a href="https://rssolusi.com" target="_blank" class="text-blue-900 underline">Relasi Symbio Solusi (rssolusi.com)</a>
                </div>
            </footer>
        </div>
    </Layout>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import Layout from '../../components/molecules/layout/layout.vue';
import useApi from '../../helpers/use-api';
import { redirectTo } from '../../helpers/redirect/redirect-to';

interface ProductIF{
    image_url: string,
    name: string,
}

const api = new useApi();
const products = ref<ProductIF[]>([]);

const getProduct = () => {
    api.get("https://api-fnb.rssolusi.com/api/products").then((res) => {
        products.value = res.data ?? [];
    });
}

onMounted(() => {
    getProduct();
});

</script>