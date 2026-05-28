export class MockEmailService {
  async sendWelcome(email) {
    console.log(`[MockEmail] Welcome email sent to ${email}`);
    return { sent: true, to: email };
  }
}
