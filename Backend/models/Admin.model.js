// import mongoose from "mongoose";

// const AdminSchema = new mongoose.Schema(
//   {
//     email: {
//       type: String,
//       required: true,
//     },

//     password: {
//       type: String,
//       required: true,
//     },

//     theme: {
//       type: String,
//       enum: ["light", "dark", "system"],
//       default: "system",
//     },
//   },
//   {
//     versionKey: false,
//   },
// );

// export const AdminModel = mongoose.model("Admin", AdminSchema);



import mongoose from "mongoose";

const AdminSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      default: "admin",
    },

    lastLoginAt: {
      type: Date,
      default: null,
    },

    theme: {
      type: String,
      enum: ["light", "dark", "system"],
      default: "system",
    },
  },
  {
    versionKey: false,
    timestamps: true,
  },
);

export const AdminModel = mongoose.model("Admin", AdminSchema);
