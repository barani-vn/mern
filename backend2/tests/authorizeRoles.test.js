import authorizeRoles from "../Middlewars/roleMiddleware.js";
import { jest } from "@jest/globals";

describe("Role Authorization Middleware", () => {
    test("should allow access when user has the correct role", () => {
        const req = {
            user: { role: "admin" }
        };

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

        const next = jest.fn();

        authorizeRoles("admin")(req, res, next);

        expect(next).toHaveBeenCalled();
    });

    test("should reject users without login", () => {
        const req = {};

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

        const next = jest.fn();

        authorizeRoles("admin")(req, res, next);

        expect(res.status).toHaveBeenCalledWith(401);
        expect(next).not.toHaveBeenCalled();
    });

    test("should reject users with the wrong role", () => {
        const req = {
            user: { role: "member" }
        };

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

        const next = jest.fn();

        authorizeRoles("admin")(req, res, next);

        expect(res.status).toHaveBeenCalledWith(403);
        expect(next).not.toHaveBeenCalled();
    });
});