import React, { useRef, useState } from "react";

const DemoVideo = () => {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    
    <section className="bg-gradient-to-b from-blue-50 to-pink-100 py-20 px-6 md:px-20 flex flex-col items-center text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 font-poppins animate-fade-in-up">
  See Toolkit in Action
</h2>
<p className="mb-8 text-gray-700 text-lg md:text-xl font-poppins animate-fade-in-up delay-150">
  Watch how AI tools can transform your workflow and save you hours of time.
</p>

      <div className="bg-gray-100 rounded-2xl shadow-xl overflow-hidden max-w-5xl w-full">
        
        {/* Video Wrapper */}
        <div className="relative aspect-video">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/assets/Laptop.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Volume Toggle Button with SVG */}
          <button
            onClick={toggleMute}
            className="absolute bottom-3 left-3 bg-white bg-opacity-80 backdrop-blur-md p-2 rounded-full shadow hover:bg-opacity-100 transition"
            aria-label="Toggle Mute"
          >
            {isMuted ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 text-gray-800"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 9L5 13H2v-2h3l4 4V9zm12.59.59L19 7.41 16.41 10l-2.59-2.59L12.59 10 15.18 12.59 12.59 15 15.18 17.41 17.77 15l2.59 2.59L22 15.18 19.41 12.59 22 10l-.41-.41z" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 text-gray-800"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5L6 9H2v6h4l5 4V5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.54 8.46A5 5 0 0117 12a5 5 0 01-1.46 3.54M19.07 6.93A9 9 0 0121 12a9 9 0 01-1.93 5.07" />
              </svg>
            )}
          </button>
        </div>

        {/* Description + Button */}
        <div className="flex flex-col md:flex-row justify-between items-center text-left bg-white p-6 md:p-8 gap-6">
          <div className="md:max-w-lg">
            <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-2">
              Transform Your Workflow with AI Toolkit
            </h3>
            <p className="text-gray-600">
              This short demo shows how AIToolkit can help you write emails, plan trips, get recommendations, and more — all in one platform.
            </p>
          </div>
          <div className="shrink-0">
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl text-sm font-medium shadow hover:bg-indigo-700 transition">
              Try It Free
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoVideo;
