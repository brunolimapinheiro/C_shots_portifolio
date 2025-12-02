// app/page.tsx
'use client';

import { Menu, X, Instagram, Mail, Phone, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';
import logo from "./imagens/logo.png"
import img1 from "./imagens/img_1.jpeg"
import img2 from "./imagens/img_2.jpeg"
import img3 from "./imagens/img_3.jpeg"
import img4 from "./imagens/img_4.jpeg"
import img5 from "./imagens/img_5.jpeg"
import img6 from "./imagens/img_6.jpeg"
import img7 from "./imagens/img_7.jpeg"

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-black to-cyan-500 p-0.5">
              <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                <span className="text-cyan-400 font-bold text-2xl">C.</span>
              </div>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-white to-cyan-400 bg-clip-text text-transparent">
              C.Shots
            </span>
          </div>

          <nav className="hidden md:flex items-center space-x-10">
            {['Início',  'Sobre', 'Contato'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-300 hover:text-cyan-400 transition relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-cyan-400"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Menu Mobile */}
        {menuOpen && (
          <div className="md:hidden bg-black/95 border-t border-cyan-500/30">
            <nav className="flex flex-col py-6 px-8 space-y-6">
              {['Início',  'Sobre', 'Contato'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className="text-xl text-cyan-400 hover:text-white transition"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="início" className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
  {/* Fundo sutil */}
  <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0f0f0f] to-black" />
  <div className="absolute inset-0 bg-cyan-500/5" />

  <div className="relative z-10 text-center px-6 max-w-7xl mx-auto">
    <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16">
      
      {/* Logo */}
      <div className="flex-shrink-0">
        <Image
          src={logo}
          alt="C.Shots - Fotografia Profissional"
          width={300}
          height={300}
          className="rounded-full drop-shadow-2xl border-8 border-black/50"
          priority
        />
    </div>

      {/* Textos */}
      <div className="text-center md:text-left max-w-2xl p-10">
        <h1 className="text-2xl md:text-4xl lg:text-6xl font-bold leading-tight">
          <span className="bg-gradient-to-r from-gray-200 via-white to-cyan-400 bg-clip-text text-transparent">
            Capturando
          </span>
          <br />
          <span className="text-cyan-400">
            Momentos Únicos
          </span>
        </h1>

        <p className="mt-8 text-lg md:text-xl text-gray-300 leading-relaxed">
          Fotografia profissional com alma. Eventos, ensaios, casamentos e tudo que merece ser eternizado.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center md:justify-start">
          <a
            href="#portfolio"
            className="group bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-10 py-5 rounded-full text-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-xl hover:shadow-cyan-500/50"
          >
            Ver Portfólio
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition" />
          </a>
          <a
            href="#contato"
            className="border-2 border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 font-bold px-10 py-5 rounded-full text-lg transition backdrop-blur-sm"
          >
            Fale Comigo
          </a>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Portfólio - Grid de Fotos */}
      {/* Portfólio - Grid de Fotos */}
      <section id="portfolio" className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent">
              Meu Trabalho
            </span>
          </h2>

          {/* Grid com as imagens reais */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Array com as fotos + informações */}
            {[
              { img: img1, title: "Ensaio fotografico", category: "C_Shots • 2025" },
              { img: img2, title: "O amor em detalhes", category: "C_Shots • 2025" },
              { img: img3, title: "Momentos que ficam", category: "C_Shots • 2025" },
              { img: img4, title: "Luz e amor", category: "C_Shots • 2025" },
              { img: img5, title: "Quando o tempo para", category: "C_Shots • 2025" },
              { img: img6, title: "O dia que disseram sim ", category: "C_Shots • 2025" },
              { img: img7, title: "Só o começo da historia", category: "C_SHots • 2025" },
            ].map((item, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl shadow-2xl cursor-pointer transition-transform duration-500 hover:scale-[1.02]"
              >
                {/* Imagem real */}
                <Image
                  src={item.img}
                  alt={item.title}
                  width={800}
                  height={1000}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  placeholder="blur" // efeito bonito enquanto carrega
                />

                {/* Overlay escuro no hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Texto que aparece no hover */}
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl md:text-3xl font-bold text-cyan-400 drop-shadow-lg">
                    {item.title}
                  </h3>
                  <p className="text-gray-200 mt-1 text-sm md:text-base opacity-90">
                    {item.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="py-24 bg-black">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-10">
            <span className="text-cyan-400">Sobre</span> Mim
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed">
  Há pouco mais de um ano fotografo com todo o carinho as histórias de Pedro II e região.  
  Trabalho com fotografia de eventos e ensaios sempre buscando capturar a essência única de cada momento.  
  Meu compromisso é entregar fotos que emocionam hoje e sempre.
</p>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="py-24 bg-gradient-to-b from-black to-[#121212]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-10">
            Vamos <span className="text-cyan-400">Criar Juntos?</span>
          </h2>
          <div className="flex flex-col md:flex-row justify-center gap-10 mt-16 text-left">
            <a
              href="https://instagram.com"
              className="flex items-center gap-4 text-xl text-gray-300 hover:text-cyan-400 transition"
            >
              <Instagram size={32} className="text-cyan-400" />
              @c_shot_zy
            </a>
           
            <a
              href="https://wa.me/8688012868"
              className="flex items-center gap-4 text-xl text-gray-300 hover:text-cyan-400 transition"
            >
              <Phone size={32} className="text-cyan-400" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 bg-black border-t border-cyan-500/20 text-center text-gray-500">
        <p>© 2025 C.Shots • Todos os direitos reservados</p>
      </footer>
    </>
  );
}