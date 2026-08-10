// ============================================
// Techglaz Labs — NextAuth.js Configuration
// ============================================

import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import { authConfig } from "./auth.config";
import { dbFallback } from "./dbFallback";

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  providers: [
    // Google OAuth Provider
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),

    // Email + Password Provider
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email and password are required");
        }

        let user: any = null;
        try {
          // Attempt MongoDB first; dbConnect will set fallback mode if it fails
          const db = await dbConnect();
          if (!db || dbFallback.isFallback) {
            user = await dbFallback.findUserByEmail(credentials.email as string);
          } else {
            user = await User.findOne({
              email: (credentials.email as string).toLowerCase(),
            }).select("+password");
          }
        } catch (dbError) {
          console.warn("Database lookup failed:", dbError);
        }

        const emailLower = (credentials.email as string).toLowerCase();
        const passwordInput = credentials.password as string;

        // Explicit Admin Credentials handling: manager@techglaz.tech / Techglaz and manager@gmail.com / Techglaz@123
        if (emailLower === "manager@techglaz.tech" || emailLower === "manager@gmail.com") {
          if (passwordInput === "Techglaz" || passwordInput === "Techglaz@123") {
            return {
              id: user?._id?.toString() || "admin-manager-techglaz-001",
              email: emailLower,
              name: user?.fullName || "Techglaz Manager",
              image: user?.image || null,
              role: "admin",
              phone: user?.phone || "+91 9137866957",
            };
          } else {
            throw new Error("Invalid email or password");
          }
        }

        // If no user was found (or if lookups crashed) and local bypass is enabled
        const isBypassEnabled = process.env.ALLOW_OFFLINE_DB_BYPASS === "true";

        if (!user && isBypassEnabled && (emailLower === "trainee@techglaz.com" || emailLower === "admin@techglazlabs.com")) {
          console.warn("Bypass enabled: Using mock authentication for local development.");
          return {
            id: "mock-trainee-id-123",
            email: emailLower,
            name: emailLower.startsWith("admin") ? "Ludhiana Admin" : "Ludhiana Trainee",
            image: null,
            role: emailLower.startsWith("admin") ? "admin" : "student",
            phone: "+91 99999 99999",
          };
        }

        if (!user || !user.password) {
          throw new Error(
            isBypassEnabled 
              ? "Database offline. Enter 'manager@techglaz.tech' (password: Techglaz) or 'manager@gmail.com' (password: Techglaz@123) to sign in as Admin."
              : "Invalid email or password"
          );
        }

        const isPasswordValid = await bcrypt.compare(
          passwordInput,
          user.password
        );

        if (!isPasswordValid) {
          throw new Error("Invalid email or password");
        }

        return {
          id: user._id.toString(),
          email: user.email,
          name: user.fullName,
          image: user.image,
          role: user.role || "student",
          phone: user.phone,
        };
      },
    }),
  ],
  callbacks: {
    ...authConfig.callbacks,
    async jwt({ token, user, account }) {
      // First run base jwt callback logic
      if (user) {
        token.id = user.id;
        token.role = (user as any).role || "student";
        token.phone = (user as any).phone;
      }

      // For OAuth sign-ins, create/update user in DB
      if (account?.provider === "google" && user) {
        const db = await dbConnect();
        if (!db || dbFallback.isFallback) {
          const existingUser = await dbFallback.findUserByEmail(user.email || "");
          if (!existingUser) {
            const newUser = await dbFallback.createUser({
              email: user.email || "",
              fullName: user.name || "Google User",
              image: user.image || undefined,
              emailVerified: new Date().toISOString(),
              role: "student",
            });
            token.id = newUser.id;
            token.role = "student";
          } else {
            token.id = existingUser.id;
            token.role = existingUser.role;
            token.phone = existingUser.phone;
            if (user.image && user.image !== existingUser.image) {
              await dbFallback.updateUserImage(user.email || "", user.image);
            }
          }
        } else {
          const existingUser = await User.findOne({ email: user.email });

          if (!existingUser) {
            const newUser = await User.create({
              email: user.email || "",
              fullName: user.name || "Google User",
              image: user.image || undefined,
              emailVerified: new Date(),
              role: "student" as const,
            });
            token.id = newUser._id.toString();
            token.role = "student";
          } else {
            token.id = existingUser._id.toString();
            token.role = existingUser.role;
            token.phone = existingUser.phone;
            // Update image if changed
            if (user.image && user.image !== existingUser.image) {
              existingUser.image = user.image;
              await existingUser.save();
            }
          }
        }
      }

      return token;
    },
  },
  secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET || "techglaz-labs-super-secret-key-32-chars-fallback-value",
});
