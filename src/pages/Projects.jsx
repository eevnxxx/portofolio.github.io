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

import { motion } from "framer-motion";

const Projects = () => {
  const [localVideoThumbnails, setLocalVideoThumbnails] = useState({});

  const projects = [
    // ================= PHOTO PROJECTS =================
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

    // ================= VIDEO YOUTUBE =================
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

    // ================= VIDEO DRIVE =================
    {
      title: "GHOST",
      description: "Video lokal Ghost.mp4.",
      videoDrive:
        "https://drive.google.com/uc?id=14KBpnIDWCcvJE21t0oitHzY93LNPerq1",
      tech: ["Video"],
    },
    {
      title: "New One",
      description: "NewOne.mp4.",
      videoDrive:
        "https://drive.google.com/uc?id=1y6TrQD2NAO6kkAEQBqEuzNLZgxaBUbyS",
      tech: ["Video"],
    },
    {
      title: "Peanut Butter",
      description: "PeanutButter.mp4.",
      videoDrive:
        "https://drive.google.com/uc?id=194QSondnV_xGYIsQFn1fpbX8NEgcAhec",
      tech: ["Video"],
    },
    {
      title: "Not Today",
      description: "Sequence.mp4.",
      videoDrive:
        "https://drive.google.com/uc?id=1qbgz_SuSfUu8xTK-1x9wpAif4MhWErxN",
      tech: ["Video"],
    },
    {
      title: "Comp.mkv",
      description: "Mawar.mp4.",
      videoDrive:
        "https://drive.google.com/uc?id=1CuZoitBXqGvdupPhYziZnmdofHP5dnmR",
      tech: ["Video"],
    },
    {
      title: "Untitled",
      description: "Grafik.mp4.",
      videoDrive:
        "https://drive.google.com/uc?id=1R1WLYLlm323sFKN7rZ3h7piyjlnGMUWZ",
      tech: ["Video"],
    },
    {
      title: "Untitled2",
      description: "Iklan.mp4.",
      videoDrive:
        "https://drive.google.com/uc?id=1CMdvTFNP00ZKbIa1zXVdMJrrej2t70Dy",
      tech: ["Video"],
    },
    {
      title: "Rewind",
      description: "Rewind.mp4.",
      videoDrive:
        "https://drive.google.com/uc?id=1ZDWceGQnDfDVftIZhAp_6Jf-BVGzztJC",
      tech: ["Video"],
    },
    {
      title: "Tamat",
      description: "Tamat.mp4.",
      videoDrive:
        "https://drive.google.com/uc?id=1F0OOrrlWNArZ6zYx8WTj2f3mhmv5QJ7s",
      tech: ["Video"],
    },
    {
      title: "Motion Graphic",
      description: "Motion.mp4.",
      videoDrive:
        "https://drive.google.com/uc?id=1Sr3GNF9pBus_x-UlZzcbtjPn3BTFjdJi",
      tech: ["Video"],
    },
    {
      title: "//Untitled.",
      description: "Instagram.mp4.",
      videoDrive:
        "https://drive.google.com/uc?id=1RMw_I0E5kSqmLTLKA6elP0GupyBaUIuD",
      tech: ["Video"],
    },
    {
      title: "From Internet",
      description: "frominternet.mp4.",
      videoDrive:
        "https://drive.google.com/uc?id=1Ii_DjiG7uqe1j6kdz-9av20atPH8W14i",
      tech: ["Video"],
    },
    {
      title: "Sore",
      description: "layangan.mp4.",
      videoDrive:
        "https://drive.google.com/uc?id=1VkZ0T-f3tF6jq21rTP0942Er2byzzZ2S",
      tech: ["Video"],
    },
    {
      title: "Swords",
      description: "swords.mp4.",
      videoDrive:
        "https://drive.google.com/uc?id=1qdJzWx87YqnGWwLvklObcgfRxA3FJJ3Q",
      tech: ["Video"],
    },
    {
      title: "Untitled6",
      description: "untitled6.mp4.",
      videoDrive:
        "https://drive.google.com/uc?id=1Ap64khfMCbIHQI3-xPcF_eznuP2I9e97",
      tech: ["Video"],
    },
    {
      title: "mkv.net",
      description: "mkv.mp4.",
      videoDrive:
        "https://drive.google.com/uc?id=1mK8eJfwKNjtZscLbLcw2EeLBzaZxIMwB",
      tech: ["Video"],
    },
    {
      title: "Lunatic",
      description: "lunatic.mp4.",
      videoDrive:
        "https://drive.google.com/uc?id=1Z8gitXIc9yFyiXZ8tNTqq7x-oQUjT2HT",
      tech: ["Video"],
    },
    {
      title: "Potrait",
      description: "potrait.mp4.",
      videoDrive:
        "https://drive.google.com/uc?id=1-KW_a1EjQY2z36hjulQsIu6gH3-NpgFy",
      tech: ["Video"],
    },
    {
      title: "BestPart",
      description: "bestpart.mp4.",
      videoDrive:
        "https://drive.google.com/uc?id=1LyfwVBGLzGYW99rq7o0KHCKC40vogQe9",
      tech: ["Video"],
    },
    {
      title: "Jungle",
      description: "jungle.mp4.",
      videoDrive:
        "https://drive.google.com/uc?id=1mRBSZbLWN7T5YT5SfNJElMXJyOAl-DMg",
      tech: ["Video"],
    },
  ];

  const getYouTubeThumbnail = (url) => {
    if (!url) return null;
    let id = "";
    if (url.includes("youtu.be/")) {
      id = url.split("youtu.be/")[1].split("?")[0];
    } else if (url.includes("watch?v=")) {
      id = url.split("v=")[1].split("&")[0];
    }
    return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
  };

  const getDriveId = (url) => {
    const match = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    return match ? match[1] : null;
  };

  const getDriveThumbnail = (url) => {
    const id = getDriveId(url);
    return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w800` : null;
  };

  const getDrivePreview = (url) => {
    const id = getDriveId(url);
    return id
      ? `https://drive.google.com/file/d/${id}/preview?autoplay=1`
      : null;
  };

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2 className="text-3xl md:text-4xl text-stone-800 mb-6">
          My Gallery
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow relative"
              whileHover={{ scale: 1.03 }}
            >
              <div className="relative">
                <img
                  src={
                    project.videoYouTube
                      ? getYouTubeThumbnail(project.videoYouTube)
                      : project.videoDrive
                        ? getDriveThumbnail(project.videoDrive)
                        : project.image
                  }
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
              </div>

              <div className="p-6 text-left">
                <h3 className="text-xl font-semibold text-stone-800 mb-2">
                  {project.title}
                </h3>
                <p className="text-zinc-600 text-sm mb-4">
                  {(project.videoYouTube ||
                    project.videoDrive ||
                    project.videoLocal) && (
                    <div
                      className="absolute top-1/2 left-1/2 z-10 pointer-events-none"
                      style={{ transform: "translate(-50%, -180%)" }}
                    >
                      <div className="bg-black bg-opacity-50 w-16 h-16 rounded-full flex items-center justify-center shadow-lg ring-2 ring-white">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="white"
                          viewBox="0 0 24 24"
                          className="w-8 h-8"
                          aria-hidden="true"
                        >
                          <path d="M4 2v20l20-10L4 2z" />
                        </svg>
                      </div>
                    </div>
                  )}
                  {project.description}
                </p>

                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();

                    if (project.videoDrive) {
                      window.open(
                        getDrivePreview(project.videoDrive),
                        "_blank",
                      );
                    } else if (project.videoYouTube) {
                      window.open(project.videoYouTube, "_blank");
                    } else {
                      window.open(project.image, "_blank");
                    }
                  }}
                  className="inline-block bg-blue-300 border-1 border-stone-800 text-stone-800 px-4 py-2 rounded-sm text-sm font-semibold hover:bg-blue-400 transition-colors"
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
