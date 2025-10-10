import express from 'express';
import { getAllProjects, createProject, getProjectById, updateProject, deleteProject } from '../controllers/project.Controller.js';
import { validateProject } from '../validators/project.Validator.js';

const router = express.Router();

router.post('/', validateProject, createProject);
router.get('/', getAllProjects);
router.get('/:id', getProjectById);
router.put('/:id', validateProject, updateProject);
router.delete('/:id', deleteProject);

export default router;