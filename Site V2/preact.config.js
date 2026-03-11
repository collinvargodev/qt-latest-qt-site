import CopyWebpackPlugin from 'copy-webpack-plugin';

export default (config, env, helpers) => {
  console.log("preact-CLI customizations go in a preact.config.js file in the root of your project.");
  // config.plugins.push( new CopyWebpackPlugin([{ context: `${__dirname}/src/assets`, from: `*.*` }]) );
};
