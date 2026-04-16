const { MailSlurp } = require('mailslurp-client');

const apiKey = process.env.MAILSLURP_API_KEY;

function getClient() {
  if (!apiKey) {
    throw new Error('MAILSLURP_API_KEY não configurada no ambiente.');
  }

  return new MailSlurp({ apiKey });
}

module.exports = {
  async createInbox() {
    const mailslurp = getClient();
    return await mailslurp.createInbox();
  },

  async waitForLatestEmail(inboxId) {
    const mailslurp = getClient();
    return await mailslurp.waitController.waitForLatestEmail({
      inboxId,
      timeout: 30000,
      unreadOnly: true
    });
  }
};