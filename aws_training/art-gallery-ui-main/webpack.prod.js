const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");

module.exports = {
  mode: "production",
  entry: {
    home: "./src/index.js",
    location: "./src/location.js",
  },
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "[name].js",
    publicPath: "./",
    clean: true,
    assetModuleFilename: "images/[path][name][ext]", // Removed extra slash after [path]
  },
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
      {
        test: /\.(png|jpe?g|gif|svg)$/i,
        type: "asset/resource",
      },
      {
        test: /\.html$/i,
        loader: "html-loader",
        options: {
          sources: {
            list: [
              // Keep processing <img>, <source>, and favicon <link rel="icon">
              "...",
              {
                tag: "link",
                attribute: "href",
                type: "src",
                filter: (tag, attribute, attributes) => {
                  // Ignore stylesheet links so they aren't moved into images/src/css/
                  const rel = attributes.find((attr) => attr.name === "rel");
                  return rel && rel.value !== "stylesheet";
                },
              },
            ],
          },
        },
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      filename: "index.html",
      template: "./src/index.html",
      chunks: ["home"],
    }),
    new HtmlWebpackPlugin({
      filename: "location.html",
      template: "./src/location.html",
      chunks: ["location"],
    }),
    // Copies src/css/* directly into dist/css/* so your HTML <link> tags work
    new CopyWebpackPlugin({
      patterns: [
        { from: "src/css", to: "css" },
      ],
    }),
  ],
};