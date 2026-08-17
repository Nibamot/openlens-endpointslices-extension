const path = require("path");

module.exports = {
  entry: "./src/renderer.tsx",
  target: "electron-renderer",
  mode: "production",
  devtool: false,
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: "ts-loader",
        exclude: /node_modules/,
      },
    ],
  },
  resolve: {
    extensions: [".tsx", ".ts", ".js"],
  },
  externals: {
    "@k8slens/extensions": "var global.LensExtensions",
    "react": "var global.React",
  },
  output: {
    libraryTarget: "commonjs2",
    filename: "renderer.js",
    path: path.resolve(__dirname, "dist"),
  },
};
