import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projectsData, GalleryItem } from "@/app/data/projectsData";

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  // Encontrar el índice del proyecto actual
  const currentIndex = projectsData.findIndex((p) => p.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = projectsData[currentIndex];
  
  // Calcular cuál es el siguiente proyecto (si es el último, vuelve al primero)
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];
  
  

  return (
    <main className="w-full bg-[#FAFAFA] min-h-screen text-black">
      
      {/* Navegación superior */}
      <div className="w-full px-6 py-8 md:px-12 flex justify-between items-center pt-24 md:pt-32">
        <Link href="/" className="text-sm font-medium hover:text-gray-500 transition-colors uppercase tracking-widest">
          &larr; Volver
        </Link>
        <span className="text-sm font-medium text-gray-400 uppercase tracking-widest">Case Study</span>
      </div>

      <header className="max-w-7xl mx-auto px-6 md:px-12 pt-12 pb-16">
        <h1 className="text-[15vw] md:text-[10vw] font-black uppercase leading-[0.85] tracking-tighter">
          {project.title} <br className="hidden md:block" />
          {project.highlightedWord && (
            <span className="bg-[#CCFF00] text-black px-4 md:px-6 inline-block mt-2">
              {project.highlightedWord}
            </span>
          )}
        </h1>
      </header>

      <section className="w-full border-t border-b border-black/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 flex flex-col md:flex-row gap-12 md:gap-32">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Categoría</h4>
            <p className="text-lg font-medium">{project.category}</p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Año</h4>
            <p className="text-lg font-medium">{project.year}</p>
          </div>
        </div>
      </section>

         {/* Imagen Principal (Hero) - Video o Imagen */}
      <section className="w-full py-12 px-4 md:px-12">
        <div className="w-full h-[50vh] md:h-[80vh] rounded-2xl overflow-hidden relative bg-gray-200">
          {project.videoUrl ? (
            <video
              src={project.videoUrl}
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              poster={project.heroImage || project.thumbnail}
            />
          ) : (
            <img
              src={project.heroImage}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          )}
        </div>
      </section>

      {/* Descripción / El Desafío */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5 relative">
            <div className="md:sticky md:top-32">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">El <br /> Desafío.</h2>
            </div>
          </div>
          <div className="md:col-span-7 flex flex-col gap-8">
            <p className="text-xl md:text-2xl text-gray-800 leading-relaxed font-medium">
              {project.description}
            </p>

            {project.linkUrl && (
              <div>
                <a
                  href={project.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 px-8 py-4 bg-black text-white font-bold uppercase text-xs tracking-widest rounded-full hover:bg-[#CCFF00] hover:text-black transition-colors"
                >
                  {project.linkText || "Ver sitio"}
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* GALERÍA DE REELS / VIDEO ADS (Formatos Verticals 9:16) */}
      {/* ========================================================= */}
      {project.reels && project.reels.length > 0 && (
        <section className="w-full px-4 md:px-12 pb-24 max-w-7xl mx-auto">
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-8">
            Formatos Publicitarios (9:16)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-items-center">
            {project.reels.map((reel) => (
              <div
                key={reel.id}
                className="w-full max-w-[360px] aspect-[9/16] rounded-2xl overflow-hidden relative bg-black shadow-xl group border border-black/5"
              >
                <video
                  src={reel.videoUrl}
                  poster={reel.poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {reel.title && (
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 via-black/30 to-transparent">
                    <p className="text-white text-sm font-semibold tracking-wide">
                      {reel.title}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ========================================================= */}
      {/* GALERÍA HÍBRIDA (Maneja tanto strings como objetos de redes) */}
      {/* ========================================================= */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="w-full max-w-[1400px] mx-auto px-6 md:px-12 py-12">
          <h3 className="text-2xl md:text-4xl font-black uppercase mb-8 text-black">
            GALERÍA DE CONTENIDO<span className="text-[#CCFF00]">.</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
            {project.gallery.map((item, index) => {
              // 1. Si es un objeto complejo (Caso "Contenido para Redes")
              if (typeof item === 'object' && item !== null) {
                const galleryObj = item as GalleryItem;
                return (
                  <div 
                    key={galleryObj.id || index} 
                    className="bg-zinc-900 border border-white/10 rounded-3xl p-3 overflow-hidden flex flex-col justify-between group hover:border-[#CCFF00]/50 transition-colors duration-300"
                  >
                    <div className="flex justify-between items-center mb-3 px-2 text-[11px] font-mono">
                      <span className="text-[#CCFF00] font-bold uppercase">{galleryObj.formatLabel}</span>
                      <span className="text-zinc-400">{galleryObj.aspectRatio}</span>
                    </div>

                    <div className="w-full aspect-[9/16] relative rounded-2xl overflow-hidden bg-zinc-800">
                      <img
                        src={galleryObj.imageUrl}
                        alt={galleryObj.title || "Contenido de redes"}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                    </div>

                    <div className="mt-3 px-2">
                      <h4 className="text-base font-bold text-white uppercase tracking-tight">
                        {galleryObj.title}
                      </h4>
                    </div>
                  </div>
                );
              }

              // 2. Si es una URL simple en string (Caso Mytoli, Procrecer, Konabil)
              return (
                <div 
                  key={index} 
                  className="w-full rounded-2xl overflow-hidden bg-gray-200 border border-black/5 shadow-md relative"
                >
                  <img
                    src={item as string}
                    alt={`${project.title} - ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Banner Siguiente Proyecto */}
      <Link 
        href={`/work/${nextProject.slug}`} 
        className="block w-full bg-[#111] text-white py-32 px-6 md:px-12 text-center hover:bg-black transition-colors rounded-t-[3rem]"
      >
        <p className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">Siguiente Proyecto</p>
        <h2 className="text-[10vw] md:text-[6vw] font-black uppercase leading-none tracking-tighter text-[#CCFF00]">
          {nextProject.title}
        </h2>
      </Link>
    </main>
  );
}