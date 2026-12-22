// PM2 settings for running the built app on your own server
const process = require('node:process')
const dotenv = require('dotenv')

dotenv.config({ quiet: true })

module.exports = {
  apps: [
    {
      name: 'example.com',
      exec_mode: 'cluster', // or 'fork'
      instances: 'max', // use '1' with 'fork'
      script: './.output/server/index.mjs',
      port: process.env.MAIN_NUXT_PORT
    },
    {
      name: 'staging.example.com',
      exec_mode: 'fork',
      instances: '1',
      script: './.output/server/index.mjs',
      port: process.env.STAG_NUXT_PORT
    }
  ]
}
