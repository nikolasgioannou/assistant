export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    // Commit messages are a single subject line: no body, no footer.
    "body-empty": [2, "always"],
    "footer-empty": [2, "always"],
  },
};
