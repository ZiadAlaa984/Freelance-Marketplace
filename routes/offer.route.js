import { Router } from "express";
import { deleteOffer, acceptOffer } from "../controllers/offer.controller.js";
import Ownership from "../middlewares/Ownership.js";
import Protect from "../middlewares/Protect.js";

const offerRouter = Router();

offerRouter.route("/:id").delete(deleteOffer);

offerRouter.route("/:id/accept").patch(Protect, Ownership, acceptOffer);

export default offerRouter;

