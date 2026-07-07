import mongoose from 'mongoose';

const fileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    originalName: {
      type: String,
      required: true,
      trim: true
    },
    fileName: {
      type: String,
      required: true,
      trim: true
    },
    url: {
      type: String,
      required: true
    },
    publicId: {
      type: String,
      required: true
    },
    size: {
      type: Number,
      required: true,
      min: 0
    },
    format: {
      type: String,
      required: true,
      lowercase: true
    },
    resourceType: {
      type: String,
      enum: ['image', 'video', 'raw'],
      default: 'raw'
    },
    uploadedAt: {
      type: Date,
      default: Date.now,
      index: true
    }
  },
  {
    versionKey: false
  }
);

fileSchema.index({ userId: 1, originalName: 'text', fileName: 'text', format: 'text' });

fileSchema.methods.toJSON = function toJSON() {
  return {
    id: this._id,
    userId: this.userId,
    originalName: this.originalName,
    fileName: this.fileName,
    url: this.url,
    publicId: this.publicId,
    size: this.size,
    format: this.format,
    resourceType: this.resourceType,
    uploadedAt: this.uploadedAt
  };
};

export default mongoose.model('File', fileSchema);
