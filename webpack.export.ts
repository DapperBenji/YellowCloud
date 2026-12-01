import { Configuration } from 'webpack'
import { merge } from 'webpack-merge'
import commonConfig from './webpack.common'

// Store export build: production bundle, followed by scripts/package.mjs
// which packages the Chrome Web Store upload zip.
const exportConfig: Configuration = merge<Configuration>(commonConfig, {
   mode: 'production',
   devtool: false
})

export default exportConfig
