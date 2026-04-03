import { motion } from 'motion/react';

export function Gallery() {
  const images = [
    { url: 'https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/572235393_17861923362510894_3648166303998990390_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=105&ig_cache_key=Mzc1MjIzNjUzMzY5MzczMzY3OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5zZHIuQzMifQ%3D%3D&_nc_ohc=chkePWVkYXEQ7kNvwHdUV5_&_nc_oc=AdrpxqWGvOgE961610oa-eC_kdBegXysJsmsqfdaXV8GxoI-QK9Uy91u1_ciNgJuVDM&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=z32NxT6KagzS-P-7LhMcGg&_nc_ss=7a32e&oh=00_Af11jw8vchoGX8_IevjVBNXUm4myAHiGbrwG7rYda0H-cw&oe=69D55E12', colSpan: 'col-span-1 md:col-span-2', rowSpan: 'row-span-2' },
    { url: 'https://instagram.fdac3-2.fna.fbcdn.net/v/t51.71878-15/560505119_1367545915049482_7441092741926001294_n.jpg?stp=dst-jpegr_e15_tt6&_nc_cat=100&ig_cache_key=MzczNjkwMTQ2OTg0MTgyNzU2MA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2Lmhkci5DMyJ9&_nc_ohc=nmeNfmQaOxUQ7kNvwEcIAmp&_nc_oc=Ado4RuqEWaSGyw9V63b3ZTiCvkOV5jYkt2WtMLtur3lW2LwhFmE8lLNpR--eIykYTKo&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&se=-1&_nc_ht=instagram.fdac3-2.fna&_nc_gid=z32NxT6KagzS-P-7LhMcGg&_nc_ss=7a32e&oh=00_Af009x4PRxgz7pPjtTQ2HDSItMPJf_62B_J7crj1gYIlbQ&oe=69D53E0E', colSpan: 'col-span-1', rowSpan: 'row-span-1' },
    { url: 'https://instagram.fdac3-1.fna.fbcdn.net/v/t51.71878-15/558115225_1249197640295436_3817468243353026483_n.jpg?stp=dst-jpegr_e15_tt6&_nc_cat=110&ig_cache_key=MzczNDI0NzQ2MTExMzEyNjM3OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2Lmhkci5DMyJ9&_nc_ohc=HWsKcZaCSUEQ7kNvwG_Q1bj&_nc_oc=AdqQwCayuzFxuF86n0-rCihO6S0PLQZlwuE3vpD6FPRyf5l7YBPAFTpm_24TH8VMSW4&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&se=-1&_nc_ht=instagram.fdac3-1.fna&_nc_gid=z32NxT6KagzS-P-7LhMcGg&_nc_ss=7a32e&oh=00_Af3jJ4h9pcUiuii6FLt8iYUjoiEuxejqTCcvJGFG3lQpCg&oe=69D5566E', colSpan: 'col-span-1', rowSpan: 'row-span-1' },
    { url: 'https://instagram.fdac3-2.fna.fbcdn.net/v/t51.71878-15/558074302_1371276441180727_1986850338190934864_n.jpg?stp=dst-jpegr_e15_tt6&_nc_cat=102&ig_cache_key=MzczNDU3Mjc2NDMwMTgxMzM4Mg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2Lmhkci5DMyJ9&_nc_ohc=h2fd3zlyrIwQ7kNvwFTo-4i&_nc_oc=AdqonVIjB8nxZgliyJCIye83juZjz4VxRvtL2y24mfFHkinwCuBq0vZTIhQWDomX_F4&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&se=-1&_nc_ht=instagram.fdac3-2.fna&_nc_gid=z32NxT6KagzS-P-7LhMcGg&_nc_ss=7a32e&oh=00_Af02Y_r9N8B0jXrkToinXTRq7BugSJidadaKRCqxdxzfOw&oe=69D535A7', colSpan: 'col-span-1', rowSpan: 'row-span-1' },
    { url: 'https://instagram.fdac3-1.fna.fbcdn.net/v/t51.71878-15/553770779_23927862713554261_4384824260496168468_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=105&ig_cache_key=MzczMDU3ODUwNjYwNzY4ODk3OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2LnNkci5DMyJ9&_nc_ohc=weR9Gv1g82sQ7kNvwGT-dHy&_nc_oc=AdqObtTdQ315zFaMr1cQazk-8x9RqHsfiz8pwFIj9S_nJW8DY-lO6pspLv3z2ViXVCs&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=z32NxT6KagzS-P-7LhMcGg&_nc_ss=7a32e&oh=00_Af0xIZWuQbCr66HmRr-e7DPltOH683whbpKdHgdMwpqMUg&oe=69D534B7', colSpan: 'col-span-1 md:col-span-2', rowSpan: 'row-span-1' },
    { url: 'https://instagram.fdac3-1.fna.fbcdn.net/v/t51.71878-15/551942065_1317228766725369_2683727772320573278_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=110&ig_cache_key=MzcyOTEzOTA1NTk4NTYwOTMwNA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2LnNkci5DMyJ9&_nc_ohc=RvBA4KfoOk0Q7kNvwGcvGxS&_nc_oc=AdqgJF2-pSuqlhoQcJvMyb-_wYD3kaAdPig-hUi_7P_Q-JnOQm7LCC31nXr7ztfcpJA&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=z32NxT6KagzS-P-7LhMcGg&_nc_ss=7a32e&oh=00_Af1tqm-ovfsSHE9tgEMzaPeDTTH0O_Gbgf6JC5buhRLrkQ&oe=69D5484A', colSpan: 'col-span-1', rowSpan: 'row-span-1' },
  ];

  return (
    <div className="pt-20 pb-16 md:pt-24 md:pb-20 bg-dark-900 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 mb-12 md:mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">Galería</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Resultados reales. Nuestro compromiso es la perfección en cada detalle.
          </p>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:auto-rows-[300px]">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className={`relative group overflow-hidden rounded-xl bg-dark-800 ${img.colSpan} ${img.rowSpan}`}
            >
              <img 
                src={img.url} 
                alt={`Gallery image ${idx + 1}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-dark-900/0 group-hover:bg-dark-900/40 transition-colors duration-500 flex items-center justify-center">
                <span className="text-white font-serif text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0">
                  Ver Detalle
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
