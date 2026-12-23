const globals = globalThis as unknown as { process?: { env: { NODE_ENV?: string } } };

describe("IS_DEVELOPMENT", () => {
    const originalProcess = globals.process;
    const originalEnv = originalProcess.env.NODE_ENV;

    beforeEach(() => {
        jest.resetModules();
    });

    afterEach(() => {
        globals.process = originalProcess;
        globals.process.env.NODE_ENV = originalEnv;
    });

    it("should be true for a development build", async () => {
        globals.process.env.NODE_ENV = "development";
        expect((await import("./isDevelopment")).IS_DEVELOPMENT).toBe(true);
    });

    it("should be false for a production build", async () => {
        globals.process.env.NODE_ENV = "production";
        expect((await import("./isDevelopment")).IS_DEVELOPMENT).toBe(false);
    });

    it("should be false when there's no process, such as a script tag in a browser", async () => {
        globals.process = undefined;
        const { IS_DEVELOPMENT } = await import("./isDevelopment");
        globals.process = originalProcess;

        expect(IS_DEVELOPMENT).toBe(false);
    });
});
