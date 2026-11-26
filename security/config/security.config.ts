export const securityConfig = {
  enabled: true,

  scan: {
    sast: true,
    sca: true,
    dast: true,
  },

  dast: {
    enabled: true,
  },
};