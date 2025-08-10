import { Link } from "react-router-dom";
import { projects } from "../data/projects";

const TopSamples: React.FC = () => {
  return (
    <div className="w-full bg-zinc-200">
      <section className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-zinc-800 mb-10 text-center">
          Featured Projects
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
          {projects
            .filter(project => project.featured) 
            .slice(0, 4) 
            .map(project => (
              <Link
                to={`/project/${project.id}`}
                key={project.id}
                className="group relative overflow-hidden rounded shadow-lg">
                <img
                  src={project.images[0]}
                  alt={project.title}
                  className="w-full h-80 object-cover transform group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-black/20 hover:bg-black/0 transition-colors flex items-end p-4">
                  <h3 className="text-white font-semibold text-lg">
                    {project.title}
                  </h3>
                </div>
              </Link>
            ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/portfolio"
            className="inline-block bg-zinc-800 text-white px-6 py-2 rounded hover:bg-zinc-700 transition">
            View All Projects
          </Link>
        </div>
      </section>
    </div>
  );
};

export default TopSamples;
