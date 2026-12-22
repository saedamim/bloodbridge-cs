import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("Missing environment variable: MONGODB_URI");

// reuse one client across hot reloads and serverless invocations,
// otherwise every reload opens a new connection pool
const globalForMongo = globalThis as unknown as { mongoClient?: MongoClient };
const client = (globalForMongo.mongoClient ??= new MongoClient(uri));

export const auth = betterAuth({
  database: mongodbAdapter(client.db("bloodbridge"), { client }),
  emailAndPassword: { enabled: true },
  // keep the session in a signed cookie for 2 minutes, so each page does not
  // have to ask the database again (this is the main cause of slow page changes)
  session: { cookieCache: { enabled: true, maxAge: 2 * 60 } },
  user: {
    // name, email and image (the avatar) are built in
    additionalFields: {
      bloodGroup: { type: "string", required: true },
      district: { type: "string", required: true },
      upazila: { type: "string", required: true },
      // input: false stops people choosing their own role or status
      role: { type: "string", defaultValue: "donor", input: false },
      status: { type: "string", defaultValue: "active", input: false },
    },
  },
  plugins: [
    // the Express server verifies this token against /api/auth/jwks
    jwt({
      jwt: {
        definePayload: ({ user }) => ({
          id: user.id,
          email: user.email,
          role: user.role,
        }),
      },
    }),
    nextCookies(), // must stay last
  ],
});
