const VideoSection = () => {
  return (
    <section className="pt-12 pb-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider block mb-3">Conócenos más</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Descubre nuestro trabajo en acción</h2>
        </div>
        
        <div className="max-w-4xl mx-auto relative rounded-3xl overflow-hidden shadow-2xl aspect-video bg-gray-900">
          <iframe 
            width="100%" 
            height="100%" 
            src="https://www.youtube.com/embed/Vj3AOm75efg?si=8v-KlBBJzpKeN-7Q" 
            title="YouTube video player" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            referrerPolicy="strict-origin-when-cross-origin" 
            allowFullScreen
            className="absolute top-0 left-0 w-full h-full"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
