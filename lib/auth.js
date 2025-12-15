import bcrypt from "bcryptjs";
import { prisma } from "./prisma.js";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]/route.js";

export async function registerUser(formData) {
  try {
    const name = formData.get("name");
    const email = formData.get("email");
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");
    const age = formData.get("age");
    const weight = formData.get("weight");
    const height = formData.get("height");
    const sex = formData.get("sex");

    // Validation
    if (!name || !email || !password || !confirmPassword) {
      return { error: "All required fields must be filled" };
    }

    if (password !== confirmPassword) {
      return { error: "Passwords do not match" };
    }

    if (password.length < 6) {
      return { error: "Password must be at least 6 characters long" };
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return { error: "User with this email already exists" };
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user with profile
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        profile: {
          create: {
            age: age ? parseInt(age) : null,
            weight: weight ? parseFloat(weight) : null,
            height: height ? parseFloat(height) : null,
            sex: sex || null
          }
        }
      },
      include: {
        profile: true
      }
    });

    return { 
      success: true, 
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        profile: user.profile
      }
    };
  } catch (error) {
    console.error("Registration error:", error);
    return { error: "Failed to create account" };
  }
}

export async function loginUser(formData) {
  try {
    const email = formData.get("email");
    const password = formData.get("password");

    if (!email || !password) {
      return { error: "Email and password are required" };
    }

    const user = await prisma.user.findUnique({
      where: { email },
      include: { profile: true }
    });

    if (!user || !user.password) {
      return { error: "Invalid credentials" };
    }

    const isCorrectPassword = await bcrypt.compare(password, user.password);

    if (!isCorrectPassword) {
      return { error: "Invalid credentials" };
    }

    return {
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        profile: user.profile
      }
    };
  } catch (error) {
    console.error("Login error:", error);
    return { error: "Failed to sign in" };
  }
}

export async function getCurrentUser() {
  const session = await getServerSession(authOptions);
  return session?.user || null;
}