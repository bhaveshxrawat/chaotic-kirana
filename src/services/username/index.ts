import { mutation } from "@convex/_generated/server";
import { createServerFn } from "@tanstack/react-start";
import { setCookie } from "@tanstack/react-start/server";
import bcrypt from "bcrypt";
import { v } from "convex/values";
import { generateUsername } from "unique-username-generator";
import { cookieName } from "@/constants";

// With maximum length constraint and random digits but no separator
const username = generateUsername("", 2, 19);
const saltRounds = 25;
export const usernameHash = createServerFn().handler(() => {
	bcrypt.hash(username, saltRounds, (err, hash) => {
		if (err) {
			throw new Error(err.message);
		}
		mutation({
			args: { username: v.string(), usernameHash: v.string() },
			handler: async (ctx, args) => {
				await ctx.db.insert("users", {
					username: args.username,
					usernameHash: args.usernameHash,
				});
			},
		});
		setCookie(cookieName, hash, {
			sameSite: true,
			secure: process.env.NODE_ENV === "production",
			maxAge: 60 * 60 * 24 * 400,
		});
	});
	return username;
});
