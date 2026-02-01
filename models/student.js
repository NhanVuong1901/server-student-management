const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [1, "Name cannot be empty"],
      maxlength: [200, "Name must be at most 200 characters"],
    },

    age: {
      type: Number,
      required: [true, "Age is required"],
      min: [18, "Age must be at least 18"],
      max: [100, "Age must be at most 100"],
    },

    contact: {
      phone: {
        type: String,
        validate: {
          validator: function (v) {
            if (!v) return true;
            return /^[0-9]{9,11}$/.test(v);
          },
          message: "Phone number must be 9-11 digits",
        },
      },
      email: {
        type: String,
        lowercase: true,
        validate: {
          validator: function (v) {
            if (!v) return true; 
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
          },
          message: "Invalid email format",
        },
      },
    },

    major: {
      type: String,
      required: [true, "Major is required"],
      enum: {
        values: ["CS", "IT", "SE", "AI", "DS"],
        message: "Major must be one of CS, IT, SE, AI, DS",
      },
    },

    grades: {
      type: [
        {
          course: {
            type: String,
            required: [true, "Course name is required"],
          },
          grade: {
            type: Number,
            required: [true, "Grade is required"],
            min: [0, "Grade must be >= 0"],
            max: [10, "Grade must be <= 10"],
          },
        },
      ],
      default: [],
    },
  },
  {
    timestamps: true,
    collection: "students",
  }
);

const StudentModel = mongoose.model("Student", studentSchema);

module.exports = StudentModel;
