import Project from "../models/project.model.js";
import Review from "../models/review.model.js";
import User from "../models/user.model.js";
import { catchAsync } from "../utils/utils.js";

export const createReview = catchAsync(async (req, res) => {
    const project = await Project.findById(req.params.id);
    if (!project) {
        throw new Error("Project not found");
    }
    if (project.status !== "completed") {
        throw new Error("Project is not completed");
    }

    if (req.user._id === project.freelancer) {
        throw new Error("You cannot review your own project");
    }


    const freelancer = await User.findById(req.body.freelancer);

    if (!freelancer) {
        throw new Error("Freelancer not found");
    }

    if (req.body.freelancer !== project.freelancer) {
        throw new Error("Freelancer is not the same as the project freelancer");
    }

    const rating = await Review.create({
        ...req.body,
        project: project._id,
        client: req.user._id
    });

    res.status(201).json({
        status: "success",
        message: "Review created successfully",
        data: rating
    });
});

export const getReviews = catchAsync(async (req, res) => {
    const reviews = await Review.find({ project: req.params.id });
    res.status(200).json({
        status: "success",
        data: reviews
    });
});