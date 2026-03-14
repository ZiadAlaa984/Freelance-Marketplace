import mongoose from "mongoose";
import Project from "./project.model.js";

const reviewSchema = new mongoose.Schema({
    freelancer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    client: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    project: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Project",
        required: true
    },

    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    comment: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});




reviewSchema.statics.getAverageRating = async function (projectId) {
    const result = await this.aggregate([
        {
            $match: { project: projectId }
        },
        {
            $group: {
                _id: '$project',
                averageRating: { $avg: '$rating' }
            }
        }
    ]);

    console.log("🚀 ~ result:", result)

    await Project.findByIdAndUpdate(projectId, {
        averageRating: result[0]?.averageRating || 0
    });
};

reviewSchema.post("save", async function () {
    await this.constructor.getAverageRating(this.project);
});

reviewSchema.index({ project: 1, client: 1 }, { unique: true });

reviewSchema.pre(/^find/, function () {
    this.populate("client", "name");
});

const Review = mongoose.model("Review", reviewSchema);

export default Review;
