import React, { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    name: "Michael Chen",
    title: "Marketing Director",
    comment:
      "AI Toolkit has completely changed how I work. The email writer alone saves me hours every week, and the travel planner helped me organize an amazing vacation without the usual stress.",
    image: "/assets/user.jpg",
    rating: 5,
  },
  {
    name: "Sarah Johnson",
    title: "Content Creator",
    comment:
      "As a content creator, the article writer has been a game-changer. It helps me overcome writer's block and generates ideas I wouldn’t have thought of. The quality is impressive.",
    image: "/assets/user2.jpg",
    rating: 5,
  },
  {
    name: "David Rodriguez",
    title: "Software Engineer",
    comment:
      "The programming assistant has saved me countless hours debugging and writing boilerplate code. It’s like having a senior developer looking over your shoulder at all times.",
    image: "/assets/user1.jpg",
    rating: 4.5,
  },
];

const stats = [
  { label: "Active Users", value: 10000 },
  { label: "AI Generations", value: 1000000 },
  { label: "Average Rating", value: 4.8 },
  { label: "Support Available", value: 24 },
];

const Counter = ({ value, label }) => {
  const [count, setCount] = useState(0);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0;
          const end = value;
          const duration = 1000;
          const step = Math.ceil(end / 60);
          const counter = setInterval(() => {
            start += step;
            if (start >= end) {
              setCount(end);
              clearInterval(counter);
            } else {
              setCount(start);
            }
          }, duration / 60);
          observer.unobserve(ref.current);
        }
      },
      { threshold: 1 }
    );

    observer.observe(ref.current);
  }, [value]);

  return (
    <div ref={ref} className="text-center">
      <h3 className="text-2xl font-bold text-indigo-500">
        {label === "Average Rating"
          ? `${count}/5`
          : label === "Support Available"
          ? `${count}/7`
          : `${count.toLocaleString()}+`}
      </h3>
      <p className="text-sm text-gray-600">{label}</p>
    </div>
  );
};

const Testimonials = () => {
  useEffect(() => {
    const container = document.querySelector(".scrollable-testimonials");
    const onWheel = (e) => {
      if (e.deltaY !== 0) {
        e.preventDefault();
        container.scrollLeft += e.deltaY;
      }
    };
    container.addEventListener("wheel", onWheel);
    return () => container.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <section className="bg-indigo-50 py-20 px-6 md:px-20">
      <h2 className="text-3xl font-bold text-center mb-2 text-gray-900">What Our Users Say</h2>
      <p className="text-center text-gray-600 mb-12">
        Join thousands of satisfied users who are transforming their workflow with AIToolkit.
      </p>

      <div className="scrollable-testimonials flex overflow-x-auto gap-6 snap-x snap-mandatory pb-4 scroll-smooth" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
        {testimonials.map(({ name, title, comment, image, rating }, i) => (
          <div
            key={i}
            className="bg-white min-w-[320px] max-w-md snap-center p-6 rounded-xl shadow hover:shadow-md transition"
          >
            <div className="text-yellow-400 mb-2 text-lg">
              {"★".repeat(Math.floor(rating)) + (rating % 1 !== 0 ? "½" : "")}
            </div>
            <p className="text-gray-700 text-sm italic">“{comment}”</p>
            <div className="flex items-center gap-4 mt-4">
              <img
                src={image}
                alt={name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h4 className="font-semibold text-gray-800">{name}</h4>
                <p className="text-sm text-gray-500">{title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>
        {`
          .scrollable-testimonials::-webkit-scrollbar {
            display: none;
          }
        `}
      </style>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
        {stats.map((stat, i) => (
          <Counter key={i} {...stat} />
        ))}
      </div>

      <div className="text-center mt-10">
        <button className="bg-indigo-600 text-white px-8 py-3 rounded-xl shadow hover:bg-indigo-700 transition">
          Start Your Free Trial Today
        </button>
      </div>
    </section>
  );
};

export default Testimonials;
