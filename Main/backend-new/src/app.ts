import express from "express";
import cors from "cors";
import type { CorsOptions } from "cors";
import morgan from "morgan";
import { clerkMiddleware, requireAuth } from "@clerk/express";

// Module routes
import { userRoutes } from "./modules/users/index.js";
import { organisationRoutes, organisationPublicRoutes } from "./modules/organisations/index.js";
import { authRoutes, attachAuthContext } from "./modules/auth/index.js";
import { rbacRoutes } from "./modules/rbac/index.js";
import { billingRoutes } from "./modules/billing/index.js";
import { invitationRoutes, invitationPublicRoutes } from "./modules/invitations/index.js";
import workflowRoutes from "./modules/workflows/routes/workflow.routes.js";
import { webhookRoutes } from "./modules/whatsapp-engine/index.js";

const allowedOrigins = ["http://localhost:3000"];

const corsOptions: CorsOptions = {
	origin: (origin, callback) => {
		if (!origin || allowedOrigins.includes(origin)) {
			return callback(null, true);
		}

		return callback(new Error("Not allowed by CORS"));
	},
	credentials: true,
	methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
	allowedHeaders: ["Content-Type", "Authorization"],
};

const app = express();

app.use(cors(corsOptions));
app.options(/.*/, cors(corsOptions));

// Ensure credentialed responses (cookies) carry matching CORS headers
app.use((req, res, next) => {
	const origin = req.headers.origin;

	if (origin && allowedOrigins.includes(origin)) {
		res.header("Access-Control-Allow-Origin", origin);
		res.header("Access-Control-Allow-Credentials", "true");
	}

	next();
});

// Increase JSON limit for image uploads (base64 is large)
app.use(express.json({ limit: '10mb' }));
app.use(morgan("dev"));

// Clerk middleware - must come BEFORE any protected routes
app.use(clerkMiddleware());


// Health check (public)
app.get("/health", (_req, res) => res.json({ status: "ok" }));

// =============================================================================
// DEBUG: Test workflow routes with auth
// =============================================================================
app.use("/api/workflows-test", requireAuth(), attachAuthContext, workflowRoutes);

// =============================================================================
// API ROUTES
// =============================================================================

// Public organisation utilities (sign-up flows)
app.use("/api/v1/organizations", organisationPublicRoutes);

// Public invitation routes (accept, verify)
app.use("/api/invitations", invitationPublicRoutes);

// WhatsApp webhook and phone number setup (webhook is public, phone setup should be protected)
app.use("/api/whatsapp", webhookRoutes);

// Auth routes (requires Clerk auth)
app.use("/api/auth", requireAuth(), attachAuthContext, authRoutes);

// User routes
app.use("/api/users", requireAuth(), userRoutes);

// Organisation routes
app.use("/api/organisations", requireAuth(), attachAuthContext, organisationRoutes);

// RBAC routes
app.use("/api/rbac", requireAuth(), attachAuthContext, rbacRoutes);

// Billing routes
app.use("/api/billing", requireAuth(), attachAuthContext, billingRoutes);

// Invitation routes (protected)
app.use("/api/invitations", requireAuth(), attachAuthContext, invitationRoutes);

// Workflow routes (protected)
app.use("/api/workflows", requireAuth(), attachAuthContext, workflowRoutes);

// =============================================================================
// 404 Handler - Log unmatched routes
// =============================================================================
app.use((req, res) => {
	console.log(`[404] No route matched: ${req.method} ${req.path}`);
	res.status(404).json({
		error: "Not Found",
		path: req.path,
		method: req.method
	});
});

export default app;
