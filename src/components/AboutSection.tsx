import type { FC } from "react";

const AboutSection: FC = () => {
  return (
    <section
      id="about-section"
      className="bg-zinc-200 py-16 px-6 md:px-20 text-gray-800">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-left">
          About the Architect
        </h2>
        <p className="text-base md:text-lg leading-relaxed text-left px-4">
          Pedram Dehghan is an architect whose work draws deep inspiration from
          the ancient wonders of Persian civilization. With a passion for the
          intricate art of stucco carving and the majestic geometry of
          structures like Persepolis, his designs are a tribute to the timeless
          elegance of Iran’s architectural legacy. He seamlessly merges
          traditional craftsmanship with modern sensibilities, creating spaces
          that feel both rooted in history and relevant to contemporary life.
          His approach is not merely about building structures but about
          reviving cultural identity through design. Every project he undertakes
          reflects a careful balance between symbolic meaning and spatial
          functionality. Whether it's the subtle curves of a carved arch or the
          powerful symmetry of a grand hall, his work tells a story of heritage,
          pride, and vision. As a brand, he represents bold creativity anchored
          in history — a rare blend that captivates clients seeking timeless
          beauty. Through his architecture, forgotten traditions are reimagined
          and reborn. His creations are more than buildings; they are cultural
          experiences carved in stone, light, and imagination.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;
