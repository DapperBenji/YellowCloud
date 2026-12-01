import { Configuration } from 'webpack'
import { merge } from 'webpack-merge'
import commonConfig from './webpack.common'

const developmentConfig: Configuration = merge<Configuration>(commonConfig, {
   mode: 'development',
   devtool: 'inline-source-map'
})

export default developmentConfig
