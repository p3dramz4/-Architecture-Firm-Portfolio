import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { projects } from "../data/projects";

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const project = projects.find(p => p.id === id);

  const [currentIndex, setCurrentIndex] = useState(0);

  if (!project) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">Project not found</h2>
        <Link to="/portfolio" className="text-blue-500 underline mt-4 block">
          Back to Portfolio
        </Link>
      </div>
    );
  }

  const imagesCount = project.images.length;

  const goPrev = () => {
    setCurrentIndex(prev => (prev === 0 ? imagesCount - 1 : prev - 1));
  };

  const goNext = () => {
    setCurrentIndex(prev => (prev === imagesCount - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-zinc-200 min-h-[90vh] pt-4 sm:pt-6 md:pt-18">
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 gap-10 ">
        <div className="flex flex-col justify-center order-2 md:order-1">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-zinc-700">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-gray-700 mb-6">{project.description}</p>

          <ul className="mb-6 list-disc pl-5 text-gray-600 space-y-1">
            <li>
              <strong>Architect:</strong> {project.architect}
            </li>
            <li>
              <strong>Year Built:</strong> {project.yearBuilt}
            </li>
            <li>
              <strong>Location:</strong> {project.location}
            </li>
            <li>
              <strong>Construction Cost:</strong> {project.constructionCost}
            </li>
            <li>
              <strong>Construction Duration:</strong>{" "}
              {project.constructionDuration}
            </li>
          </ul>

          <p className="mb-6 text-gray-700 whitespace-pre-line">
            {project.detailsExtended}
          </p>

          <Link
            to="/contact"
            className="bg-zinc-800 text-white px-4 py-2 rounded-md hover:bg-zinc-700 transition w-max">
            Contact Us
          </Link>
        </div>
        <div>
          <div className="relative mb-4">
            <img
              src={project.images[currentIndex]}
              alt={`${project.title} ${currentIndex + 1}`}
              className="w-[75%] md:w-full h-100 sm:h-120 md:h-[520px] object-cover rounded shadow mx-auto"
            />
            <button
              onClick={goPrev}
              className="absolute top-1/2 left-2 -translate-y-1/2 bg-black/25 text-white p-2 rounded hover:bg-opacity-70 transition cursor-pointer"
              aria-label="Previous Image">
              &#8592;
            </button>
            <button
              onClick={goNext}
              className="absolute top-1/2 right-2 -translate-y-1/2 bg-black/25 text-white p-2 rounded hover:bg-opacity-70 transition cursor-pointer"
              aria-label="Next Image">
              &#8594;
            </button>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {project.images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`${project.title} ${index + 1}`}
                className={`h-24 w-full object-cover rounded cursor-pointer border-2 transition ${
                  currentIndex === index
                    ? "border-zinc-800"
                    : "border-transparent"
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
