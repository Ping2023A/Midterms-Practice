import Project from "../Midterms-Practice/models/Project.js";
import Task from "../models/Task.js";

const createProject = async (projectData) => {
    const project = new Project(projectData);
    return await project.save();
};

export const getAllProjects = async () => {
  try {
    // Fetch all projects
    const projects = await Project.find().lean(); // .lean() makes data plain JS objects

    // For each project, attach its related tasks
    const projectsWithTasks = await Promise.all(
      projects.map(async (project) => {
        const tasks = await Task.find({ projectId: project._id }).lean();
        return { ...project, tasks };
      })
    );

    return projectsWithTasks;
  } catch (error) {
    throw new Error("Failed to fetch projects with tasks: " + error.message);
  }
};

const getProjectById = async (id) => {
  const project = await Project.findById(id).lean();
  if (!project) return null;
  const tasks = await Task.find({ projectId: id }).lean();
  return { ...project, tasks };
};

const updateProject = async (id, data) =>
  await Project.findByIdAndUpdate(id, data, { new: true });

const deleteProject = async (id) => await Project.findByIdAndDelete(id);

export default {
    createProject,
    getAllProjects,
    getProjectById,
    updateProject,
    deleteProject
};