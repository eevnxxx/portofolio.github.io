import React, { useState, useEffect } from "react";
import kapal1Img from "../assets/kapal1.JPG";
import mancingImg from "../assets/mancing.JPG";
import gunungImg from "../assets/gunung.jpg";
import pohonImg from "../assets/pohon.jpg";
import berlayarImg from "../assets/berlayar.JPG";
import keretaImg from "../assets/kereta.jpg";
import bragaImg from "../assets/braga.JPG";
import pasarImg from "../assets/pasar.JPG";
import mobilImg from "../assets/mobil.JPG";
import pantaiImg from "../assets/pantai.JPG";

// Video lokal
import videoGhost from "../assets/Ghost.mp4";
import NewOne from "../assets/NewOne.mp4";
import PeanutButter from "../assets/Peanut Butter.mp4";
import Sequence from "../assets/Sequence.mp4";
import Mawar from "../assets/Mawar.mp4";
import Grafik from "../assets/Grafik.mp4";
import Iklan from "../assets/Iklan.mp4";
import Rewind from "../assets/Rewind.mp4";
import tamat from "../assets/tamat.mp4";
import Motion from "../assets/Motion.mp4";

import { motion } from "framer-motion";

const Projects = () => {
  const [localVideoThumbnails, setLocalVideoThumbnails] = useState({});

  const projects = [
    // PHOTO PROJECTS
    {
      title: "LAUT BERCERITA",
      description:
        "Seorang nelayan muda, hidup di tepi laut yang tenang sekaligus penuh misteri. Suatu hari, ia menemukan peti tua berisi peta kuno yang menuntunnya ke pulau tersembunyi.",
      image: kapal1Img,
      tech: ["Adobe Lightroom"],
    },
    {
      title: "FRIENDSHIP",
      description:
        "True friendship is like fishing together — patience, laughter, and moments of quiet make the bond unforgettable.",
      image: mancingImg,
      tech: ["Adobe Lightroom"],
    },
    {
      title: "LOCATION UNKNOWN",
      description:
        "Pada sebuah garis waktu yang merangkak maju, akan ada saatnya kau bertemu dengan satu orang yang mengubah hidupmu untuk selamanya.",
      image: gunungImg,
      tech: ["unknown"],
    },
    {
      title: "SUMMER",
      description:
        "Aku, biarlah seperti bumi. Menopang meski diinjak, memberi meski dihujani, diam meski dipanasi. Sampai kau sadar, jika aku hancur kau juga.",
      image: pohonImg,
      tech: ["unknown"],
    },
    {
      title: "BERLAYAR",
      description:
        "Aku tidak tahu di mana ujung perjalanan ini, aku tidak bisa menjanjikan apapun. Tapi, selama aku mampu, mimpi-mimpi kita adalah prioritas.",
      image: berlayarImg,
      tech: ["unknown"],
    },
    {
      title: "PERJALANAN",
      description:
        "Kebebasan bukan hanya pergi ke mana pun yang kau mau, tapi hidup sesuai dengan hatimu sendiri.",
      image: keretaImg,
      tech: ["unknown"],
    },
    {
      title: "BANDUNG|2024",
      description:
        "Jatuh hati tidak pernah bisa memilih. Tuhan memilihkan. Kita hanyalah korban. Kecewa adalah konsekuensi, bahagia adalah bonus.",
      image: bragaImg,
      tech: ["unknown"],
    },
    {
      title: "SUPERHERO",
      description:
        "Jangan pernah menyerah. Jika kamu berhenti, itulah akhir dari segalanya.",
      image: pasarImg,
      tech: ["unknown"],
    },
    {
      title: "SUDUT KOTA",
      description: "Aku diam, bukan berarti tak memperhatikan.",
      image: mobilImg,
      tech: ["unknown"],
    },
    {
      title: "HEAL",
      description:
        "Pelajari sebelum berasumsi. Dengarkan sebelum memaki. Mengerti sebelum menghakimi. Rasakan sebelum menyakiti. Perjuangkan sebelum pergi.",
      image: pantaiImg,
      tech: ["unknown"],
    },

    // VIDEO PROJECTS YOUTUBE
    {
      title: "SERASI X IPB",
      description: "Podcast.",
      videoYouTube: "https://www.youtube.com/watch?v=l0FlPfAVG0A",
      tech: ["Video"],
    },
    {
      title: "LENTERA MALAM X UPJ",
      description: "Entertaiment.",
      videoYouTube: "https://www.youtube.com/watch?v=SX2CZpqkCvg",
      tech: ["Video"],
    },
    {
      title: "ONE DAY|SHORT MOVIE",
      description: "Short Movie.",
      videoYouTube: "https://youtu.be/w8ZJ0ai1Kjo",
      tech: ["Video"],
    },
    {
      title: "PROJECT 0",
      description: "Short Movie.",
      videoYouTube: "https://youtu.be/f2PYKDnbRg8",
      tech: ["Video"],
    },
    {
      title: "INTRODUCTION",
      description: "Reels",
      videoYouTube: "https://youtu.be/508agqOak6g",
      tech: ["Video"],
    },
    {
      title: "CULTURE SHOW",
      description: "Reels",
      videoYouTube: "https://youtu.be/FfiJTHDc2wU",
      tech: ["Video"],
    },
    {
      title: "AQUILA|SHORT MOVIE",
      description: "Short Movie",
      videoYouTube: "https://youtu.be/QxkES5y8p64",
      tech: ["Video"],
    },

    // VIDEO PROJECT LOKAL
    {
      title: "GHOST",
      description: "Video lokal Ghost.mp4.",
      videoLocal: videoGhost,
      tech: ["Video"],
    },
    {
      title: "New One",
      description: "NewOne.mp4.",
      videoLocal: NewOne,
      tech: ["Video"],
    },
    {
      title: "Peanut Butter",
      description: "PeanutButter.mp4.",
      videoLocal: PeanutButter,
      tech: ["Video"],
    },
    {
      title: "Not Today",
      description: "Sequence.mp4.",
      videoLocal: Sequence,
      tech: ["Video"],
    },
    {
      title: "Comp.mkv",
      description: "Mawar.mp4.",
      videoLocal: Mawar,
      tech: ["Video"],
    },
    {
      title: "Untitled",
      description: "Grafik.mp4.",
      videoLocal: Grafik,
      tech: ["Video"],
    },
    {
      title: "Untitled2",
      description: "Iklan.mp4.",
      videoLocal: Iklan,
      tech: ["Video"],
    },
    {
      title: "Rewind",
      description: "Rewind.mp4.",
      videoLocal: Rewind,
      tech: ["Video"],
    },
    {
      title: "Tamat",
      description: "Tamat.mp4.",
      videoLocal: tamat,
      tech: ["Video"],
    },
    {
      title: "Motion Graphic",
      description: "Motion.mp4.",
      videoLocal: Motion,
      tech: ["Video"],
    },
  ];

  // Generate thumbnail video lokal
  useEffect(() => {
    projects.forEach((project) => {
      if (project.videoLocal) {
        const video = document.createElement("video");
        video.src = project.videoLocal;
        video.crossOrigin = "anonymous";

        // Tunggu metadata siap dulu
        video.addEventListener("loadedmetadata", () => {
          // Pilih waktu thumbnail (misal 1 detik)
          const seekTime = Math.min(1, video.duration / 2);
          video.currentTime = seekTime;
        });

        // Setelah video seek selesai, ambil frame
        video.addEventListener("seeked", () => {
          const canvas = document.createElement("canvas");
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          setLocalVideoThumbnails((prev) => ({
            ...prev,
            [project.title]: canvas.toDataURL("image/jpeg"),
          }));
        });
      }
    });
  }, []);

  // Fungsi thumbnail YouTube
  const getYouTubeThumbnail = (url) => {
    if (!url) return null;
    let videoId = "";
    if (url.includes("youtu.be/")) {
      videoId = url.split("youtu.be/")[1].split("?")[0];
    } else if (url.includes("youtube.com/watch?v=")) {
      videoId = url.split("v=")[1].split("&")[0];
    }
    return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  };

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          className="text-3xl md:text-4xl text-stone-800 mb-6"
          style={{ fontFamily: "satoshi-black" }}
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          My Gallery
        </motion.h2>

        <motion.p
          className="mb-10 text-zinc-600 leading-relaxed max-w-2xl mx-auto text-base"
          style={{ fontFamily: "satoshi-medium" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Here are some of the projects I've worked on, showcasing my skills in
          creating engaging videos, stunning photo edits, and visually
          appealing, user-friendly websites.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow relative"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
            >
              {/* Thumbnail */}
              <div className="relative">
                <img
                  src={
                    project.videoYouTube
                      ? getYouTubeThumbnail(project.videoYouTube)
                      : project.videoLocal
                      ? localVideoThumbnails[project.title] || ""
                      : project.image
                  }
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
                {/* Ikon play jika video */}
                {(project.videoYouTube || project.videoLocal) && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-black bg-opacity-40 w-16 h-16 rounded-full flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="white"
                        viewBox="0 0 24 24"
                        strokeWidth={0}
                        stroke="white"
                        className="w-8 h-8"
                      >
                        <path d="M4 2v20l20-10L4 2z" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-6 text-left">
                <h3
                  className="text-xl font-semibold text-stone-800 mb-2"
                  style={{ fontFamily: "satoshi-bold" }}
                >
                  {project.title}
                </h3>
                <p
                  className="text-zinc-600 text-sm mb-4"
                  style={{ fontFamily: "satoshi-medium" }}
                >
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="bg-blue-200 text-blue-800 px-2 py-1 rounded-full text-xs"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={project.videoYouTube || project.image}
                  onClick={(e) => {
                    e.preventDefault();
                    if (project.videoLocal) {
                      const videoWindow = window.open("", "_blank");
                      videoWindow.document.write(`
                        <html>
                          <head><title>${project.title}</title></head>
                          <body style="margin:0; display:flex; justify-content:center; align-items:center; height:100vh; background:#000;">
                            <video src="${project.videoLocal}" controls autoplay style="max-width:100%; max-height:100%;"></video>
                          </body>
                        </html>
                      `);
                    } else {
                      window.open(
                        project.videoYouTube || project.image,
                        "_blank"
                      );
                    }
                  }}
                  className="inline-block bg-blue-300 border-1 border-stone-800 text-stone-800 px-4 py-2 rounded-sm text-sm font-semibold hover:bg-blue-400 transition-colors"
                  style={{ fontFamily: "satoshi-medium" }}
                >
                  View
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
