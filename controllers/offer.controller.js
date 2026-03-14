import Offer from "../models/offer.models.js";
import { catchAsync } from "../utils/utils.js";
import Project from "../models/project.model.js";
const createOffer = catchAsync(async (req, res) => {
    const offer = await Offer.create({ ...req.body, freelancer: req.user._id, project: req.params.id });
    res.status(201).json({
        status: "success",
        data: offer
    });
});

const getOffers = catchAsync(async (req, res) => {
    const offers = await Offer.find({ project: req.params.id });
    res.json({
        status: "success",
        data: offers
    });
});

const deleteOffer = catchAsync(async (req, res) => {
    await Offer.findByIdAndDelete(req.params.id);
    res.json({
        status: "success",
        data: null
    });
});

const acceptOffer = catchAsync(async (req, res) => {
    const { id: projectId } = req.params;
    const { freelancer: freelancerId } = req.body;

    // 1. Update the Project
    const project = await Project.findById(projectId);
    if (!project) throw new Error("Project not found");
    if (project.status === "in-progress") throw new Error("Project is already in progress");

    project.status = "in-progress";
    project.assignedFreelancer = freelancerId;
    await project.save();

    // 2. Reject ALL other offers for this project EXCEPT the winner
    await Offer.updateMany(
        { project: projectId, freelancer: { $ne: freelancerId } },
        { $set: { status: "rejected" } }
    );

    // 3. Accept the specific freelancer's offer
    const acceptedOffer = await Offer.findOneAndUpdate(
        { project: projectId, freelancer: freelancerId },
        { $set: { status: "accepted" } },
        { new: true } // Returns the updated document
    );

    if (!acceptedOffer) throw new Error("Offer not found");

    res.json({
        status: "success",
        data: { project, acceptedOffer }
    });
});

export { createOffer, getOffers, deleteOffer, acceptOffer };