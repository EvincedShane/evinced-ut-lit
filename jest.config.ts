module.exports = {
  preset: "ts-jest",
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],

  // IMPORTANT: allow-transform ESM deps (lit, @lit, @evinced, user-event)
  transformIgnorePatterns: [
    "node_modules/(?!(lit|lit-html|lit-element|@lit|@evinced|@testing-library/user-event)/)",
  ],

  transform: {
    // TS via ts-jest
    "^.+\\.(ts|tsx)$": ["ts-jest", { isolatedModules: true }],
    // JS/MJS via babel-jest → transpile ESM in node_modules to CJS Jest can run
    "^.+\\.(mjs|js|jsx)$": [
      "babel-jest",
      {
        presets: [["@babel/preset-env", { targets: { node: "current" } }]],
      },
    ],
  },
};
