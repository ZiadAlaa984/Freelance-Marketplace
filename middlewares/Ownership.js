import Project from "../models/project.model.js";
import { catchAsync } from "../utils/utils.js";

const Ownership = catchAsync(async (req, res, next) => {

    if (req.user.role === 'admin') {
        return next();
    }

    const project = await Project.findById(req.params.id).select("createdBy");

    if (!project) {
        throw new Error('Project not found');
    }

    const ownerId = project.createdBy._id || project.createdBy;


    if (ownerId.toString() !== req.user.id) {
        throw new Error("Unauthorized");
    }

    next();
});

export default Ownership;


