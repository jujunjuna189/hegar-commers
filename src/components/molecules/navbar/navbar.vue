<template>
    <!-- Navbar -->
    <header class="text-gray-800 absolute top-0 z-10 w-full">
        <div class="max-w-7xl mx-auto px-5 md:px-6 py-4 flex items-center justify-between bg-white rounded-3xl md:border border-gray-200 mt-4.5">
            <!-- Logo -->
            <div class="flex flex-col space-x-2">
                <span class="text-2xl">TOKO <span class="font-bold text-green-800">HEGAR</span></span>
                <small>Distributor Bahan Segar</small>
            </div>


            <!-- Menu -->
            <!-- <nav class="hidden md:flex space-x-6 font-medium">
                <a href="#" class="hover:text-yellow-300">Beranda</a>
                <a href="#" class="hover:text-yellow-300">Perusahaan</a>
                <a href="#" class="hover:text-yellow-300">Produk Kami</a>
                <a href="#" class="hover:text-yellow-300">Artikel</a>
                <a href="#" class="hover:text-yellow-300">Katalog</a>
                <a href="#" class="hover:text-yellow-300">Download</a>
                <a href="#" class="hover:text-yellow-300">Karir</a>
            </nav> -->

            <div class="flex gap-2">
                <!-- <a href="#" class="rounded-full p-2 bg-gray-100 px-7 flex gap-2 items-center">
                    <svg  xmlns="http://www.w3.org/2000/svg"  width="22"  height="22"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-shopping-cart"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M6 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M17 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M17 17h-11v-14h-2" /><path d="M6 5l14 1l-1 7h-13" /></svg>
                    <p>Keranjang</p>
                </a> -->
                <!-- Button Contact -->
                <a :href="redirectTo.wa()" target="_blank" class="bg-[#FFD634] px-4 py-2 rounded-full font-semibold hover:bg-gray-200">
                    Hubungi Kami
                </a>
            </div>
        </div>
    </header>
</template>

<script setup lang="ts">
import { redirectTo } from '../../../helpers/redirect/redirect-to';

</script>