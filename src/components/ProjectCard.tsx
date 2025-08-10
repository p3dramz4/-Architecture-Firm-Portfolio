import type { FC } from "react";
import type { Project } from "../types/project";
import { Link } from "react-router-dom";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow duration-200">
      <Link to={`/project/${project.id}`}>
        <img
          src={project.images[0]}
          alt={project.title}
          className="w-full h-48 object-cover"
        />
        <div className="p-4">
          <h4 className="text-lg font-semibold">{project.title}</h4>
        </div>
      </Link>
    </div>
  );
};

export default ProjectCard;
