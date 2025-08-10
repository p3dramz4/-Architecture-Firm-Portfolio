import { Link } from "react-router-dom";
import { projects } from "../data/projects";

const Portfolio: React.FC = () => {
  return (
    <div className="bg-zinc-200">
      <section className="max-w-7xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold text-center mb-12 text-zinc-500">
          Full Portfolio
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 ">
          {projects.map(project => (
            <Link
              to={`/project/${project.id}`}
              key={project.id}
              className="group relative overflow-hidden rounded shadow hover:shadow-xl transition">
              <img
                src={project.images[0]}
                alt={project.title}
                className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/25 hover:bg-black/0 flex items-end p-4">
                <h3 className="text-white font-semibold text-lg">
                  {project.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
