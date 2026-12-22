"use client";

import Image from "next/image";
import dynamic from "next/dynamic";

const NaraMap = dynamic(() => import("./Map"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[450px] items-center justify-center rounded-2xl bg-[#F1EFF8] text-[#7772B7]">
      地図を読み込み中...
    </div>
  ),
});

const spots = [
  {
    number: "01",
    name: "東大寺",
    description: "大仏が見守る、奈良を代表する場所",
    category: "HISTORY",
    image: "/images/todai-ji.jpg",
  },
  {
    number: "02",
    name: "春日大社",
    description: "朱色の社殿と、静かな森の風景",
    category: "CULTURE",
    image: "/images/kasuga.jpg",
  },
  {
    number: "03",
    name: "ならまち",
    description: "古い町家が残る、風情ある町並み",
    category: "TOWN",
    image: "/images/naramachi.jpg",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAF9F7] text-[#34323B]">
      <header className="px-6 py-5">
        <p className="text-lg font-semibold tracking-widest text-[#7772B7]">
          NARA
        </p>
        <p className="text-xs tracking-widest text-gray-500">
          PHOTO JOURNEY
        </p>
      </header>

      <section className="px-6 py-20">
        <p className="mb-8 text-xs tracking-widest text-[#8984C3]">
          DISCOVER NARA, CREATE YOUR STORY
        </p>
        <h1 className="text-4xl font-light leading-relaxed tracking-widest">
          奈良に出会う。
          <br />
          奈良を見つける。
          <br />
          <span className="text-[#8984C3]">奈良を残す。</span>
        </h1>
        <p className="mt-8 text-sm leading-8 text-gray-500">
          あなたが歩いた奈良の物語を、写真に残しませんか。
        </p>
      </section>

      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs tracking-widest text-[#8984C3]">
            JOURNEY MAP
          </p>
          <h2 className="mt-4 text-2xl tracking-widest">
            奈良を歩いてみよう
          </h2>
          <p className="mt-4 mb-8 text-sm leading-7 text-gray-500">
            地図のピンを押すと、それぞれの場所の物語に出会えます。
          </p>
          <NaraMap />
        </div>
      </section>

      <section className="bg-[#FAF9F7] px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs tracking-widest text-[#8984C3]">
            EXPLORE NARA
          </p>
          <h2 className="mt-4 text-2xl tracking-widest">
            奈良の風景に出会う
          </h2>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {spots.map((spot) => (
              <article
                key={spot.number}
                className="overflow-hidden rounded-2xl border border-[#ECEAF5] bg-white"
              >
                <div className="relative h-56 w-full">
                  <Image
                    src={spot.image}
                    alt={spot.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs tracking-widest text-[#8984C3]">
                    {spot.category} / {spot.number}
                  </p>
                  <h3 className="mt-5 text-2xl">{spot.name}</h3>
                  <p className="mt-4 text-sm leading-7 text-gray-500">
                    {spot.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="px-6 py-10 text-center">
        <p className="text-sm tracking-widest text-[#8984C3]">
          NARA PHOTO JOURNEY
        </p>
      </footer>
    </main>
  );
}


