// module.exports = {
//   allowCypressEnv: false,

//   e2e: {
//     setupNodeEvents(on, config) {
//       // implement node event listeners here
//     },
//   },
// };
// import { defineConfig } from 'cypress'

// export default defineConfig({
//   e2e: {
//     setupNodeEvents(on, config) {
//     },
//     env: {
//       snapshotOnly: true
//     }
//   },
// })
import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
    },
    env: {
      snapshotOnly: true
    }
  },
})