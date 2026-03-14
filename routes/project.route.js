import { Router } from "express";
import { getProjects, getProject, createProject, deleteProject, updateProject } from "../controllers/project.controller.js";
import { accountType } from "../middlewares/restrictTo.js";
import { createOffer, getOffers } from "../controllers/offer.controller.js";
import Ownership from "../middlewares/Ownership.js";
import { createReview, getReviews } from "../controllers/review.controller.js";
import Protect from "../middlewares/Protect.js";

const projectRouter = Router();

projectRouter.route("/").get(getProjects).post(Protect, accountType("client"), createProject);
projectRouter.route("/:id").get(getProject).delete(Protect, Ownership, deleteProject).patch(Protect, Ownership, updateProject);

// review routes
projectRouter.route("/:id/reviews").post(Protect, accountType("client"), Ownership, createReview).get(getReviews);

// offer routes
projectRouter.route("/:id/offers").post(Protect, accountType("freelancer"), createOffer).get(Protect, getOffers);

export default projectRouter;   
