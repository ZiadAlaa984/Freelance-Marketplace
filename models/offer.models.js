import mongoose from "mongoose";

const offerSchema = new mongoose.Schema({
    price: {
        type: Number,
        required: true
    },
    message: {
        type: String,
        required: true
    },
    deliveryTime: {
        type: Number,
        required: true
    },
    project: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Project",
        required: true
    },
    freelancer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'accepted', 'rejected'],
        default: 'pending'
    }
}, {
    timestamps: true
});



offerSchema.index({ project: 1, freelancer: 1 }, { unique: true });

offerSchema.pre(/^find/, function () {
    this.populate({
        path: "freelancer",
        select: "name email"
    });
});

const Offer = mongoose.model("Offer", offerSchema);
export default Offer;