import { catchAsync } from "../utils/utils.js";
import Project from "../models/project.model.js";
import APIFeatures from "../utils/APIFeatures.js";

const getProjects = catchAsync(async (req, res) => {
    const features = new APIFeatures(Project.find(), req.query)
        .filter()
        .sort()
        .limitFields()
        .paginate();

    const projects = await features.query;
    res.json({
        data: projects,
        count: projects.length
    });
});

const getProject = catchAsync(async (req, res) => {
    const project = await Project.findById(req.params.id);
    res.json({
        data: project
    });
});

const createProject = catchAsync(async (req, res) => {
    const project = await Project.create({ ...req.body, createdBy: req.user._id });
    res.json({
        status: "Created Project Successfully",
        data: project
    });
});
const updateProject = catchAsync(async (req, res) => {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    });
    res.json({
        status: "Updated Project Successfully",
        data: project
    });
});

const deleteProject = catchAsync(async (req, res) => {
    await Project.findByIdAndDelete(req.params.id);
    res.json({
        status: "Deleted Project Successfully",
        data: null
    });
});

export { getProjects, getProject, createProject, deleteProject, updateProject };