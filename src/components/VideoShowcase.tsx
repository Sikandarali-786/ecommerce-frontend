const videoItems = [
  {
    src: 'https://res.cloudinary.com/ka81lo5n/video/upload/v1798676045/video-1.mp4',
  },
  {
    src: 'https://res.cloudinary.com/ka81lo5n/video/upload/v1798676178/video-2.mp4',
  },
   {
    src: 'https://res.cloudinary.com/ka81lo5n/video/upload/v1798792368/video-3.mp4',
  },
   {
    src: 'https://res.cloudinary.com/ka81lo5n/video/upload/v1798792405/video-4.mp4',
  },
];

const VideoShowcase = () => {
  return (
    <section className="py-16 w-full px-4 sm:px-6 lg:px-8 bg-slate-100">
      <style>{`
        @keyframes video-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .video-marquee {
          animation: video-marquee 32s linear infinite;
        }
        .video-marquee:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .video-marquee {
            animation: none;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl text-center mb-10">
        <p className="text-xs uppercase tracking-[0.28em] text-orange-600 font-bold mb-2">Watch product stories</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Customer Video Reviews</h2>
        <p className="text-sm text-slate-500 mt-2">See our products in action and learn why customers love them.</p>
      </div>

      <div className="mx-auto max-w-7xl overflow-hidden">
        <div className="video-marquee flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 gap-4 pr-4 sm:gap-6 sm:pr-6">
              {videoItems.map((item, index) => (
                <div
                  key={`${copy}-${index}`}
                  className="group w-[85vw] shrink-0 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm sm:w-[320px] xl:w-[280px]"
                >
                  <div className="relative overflow-hidden rounded-t-3xl bg-slate-900">
                    <video
                      className="aspect-[9/16] h-[500px] w-full object-cover"
                      src={item.src}
                      controls
                      muted
                      playsInline
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoShowcase;
