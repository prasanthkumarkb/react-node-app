class GetDashboardUseCase {
  execute(userId) {
    // Business logic for dashboard
    return { message: `Welcome to the dashboard, User ${userId}!` };
  }
}

module.exports = new GetDashboardUseCase();
