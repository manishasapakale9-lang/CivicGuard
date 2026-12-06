
import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import Authority from "./models/Authority.js";

dotenv.config();

const seedAuthority = async () => {
  try {
    await mongoose.connect(process.env.MONGOURL);

    console.log("MongoDB connected");

    const email = "police@example.com";
    const plainPassword = "123456";

    // Delete old authority if it already exists
    await Authority.deleteOne({ email });

    // Hash password
    const hashedPassword = await bcrypt.hash(plainPassword, 10);

    const authority = await Authority.create({
      name: "John Police Officer",
      email,
      phone: "9876543210",
      department: "police",
      password: hashedPassword,

      location: {
        latitude: 15.8528,
        longitude: 74.4975,
      },

      profileImage: "",
      role: "authority",
    });

    console.log("Authority created successfully");
    console.log("Email:", email);
    console.log("Password:", plainPassword);

    process.exit(0);
  } catch (error) {
    console.error("Error creating authority:", error);
    process.exit(1);
  }
};

seedAuthority();
