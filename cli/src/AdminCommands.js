import chalk from 'chalk';
import inquirer from 'inquirer';
import ora from 'ora';
import Table from 'cli-table3';
import { format } from 'date-fns';

export class AdminCommands {
  constructor(client) {
    this.client = client;
  }

  async interactiveAdmin() {
    const currentUser = await this.client.getCurrentUser();
    if (!currentUser || currentUser.role !== 'admin') {
      console.log(chalk.red('✗ Admin access required'));
      return;
    }

    const { action } = await inquirer.prompt([
      {
        type: 'list',
        name: 'action',
        message: 'Admin Management:',
        choices: [
          { name: '👥 User Management', value: 'users' },
          { name: '📊 Platform Statistics', value: 'stats' },
          { name: '🛡️ Content Moderation', value: 'moderation' },
          { name: '⚔️ Battle Management', value: 'battles' },
          { name: '📝 Reports & Analytics', value: 'reports' },
          { name: '⚙️ System Configuration', value: 'config' },
          { name: '🚨 Security Monitoring', value: 'security' },
          { name: '⬅️ Back', value: 'back' }
        ]
      }
    ]);

    switch (action) {
      case 'users':
        await this.userManagement();
        break;
      case 'stats':
        await this.showPlatformStats();
        break;
      case 'moderation':
        await this.contentModeration();
        break;
      case 'battles':
        await this.battleManagement();
        break;
      case 'reports':
        await this.viewReports();
        break;
      case 'config':
        await this.systemConfiguration();
        break;
      case 'security':
        await this.securityMonitoring();
        break;
      case 'back':
        return;
    }
  }

  async userManagement() {
    const { action } = await inquirer.prompt([
      {
        type: 'list',
        name: 'action',
        message: 'User Management:',
        choices: [
          { name: '📋 List Users', value: 'list' },
          { name: '🔍 Search User', value: 'search' },
          { name: '🚫 Ban User', value: 'ban' },
          { name: '✅ Unban User', value: 'unban' },
          { name: '👑 Promote to Admin', value: 'promote' },
          { name: '📊 User Statistics', value: 'stats' },
          { name: '🔄 Reset User Password', value: 'reset_password' },
          { name: '⬅️ Back', value: 'back' }
        ]
      }
    ]);

    switch (action) {
      case 'list':
        await this.listUsers();
        break;
      case 'search':
        await this.searchUser();
        break;
      case 'ban':
        await this.banUser();
        break;
      case 'unban':
        await this.unbanUser();
        break;
      case 'promote':
        await this.promoteUser();
        break;
      case 'stats':
        await this.userStats();
        break;
      case 'reset_password':
        await this.resetUserPassword();
        break;
      case 'back':
        return;
    }
  }

  async listUsers() {
    const answers = await inquirer.prompt([
      {
        type: 'number',
        name: 'page',
        message: 'Page number:',
        default: 1,
        validate: input => input > 0 || 'Page must be positive'
      },
      {
        type: 'number',
        name: 'limit',
        message: 'Users per page:',
        default: 20,
        validate: input => input > 0 && input <= 100 || 'Limit must be 1-100'
      },
      {
        type: 'list',
        name: 'filter',
        message: 'Filter users:',
        choices: [
          { name: 'All Users', value: 'all' },
          { name: 'Active Users', value: 'active' },
          { name: 'Banned Users', value: 'banned' },
          { name: 'Premium Users', value: 'premium' },
          { name: 'Admin Users', value: 'admin' }
        ]
      }
    ]);

    const spinner = ora('Loading users...').start();
    try {
      const users = await this.client.getUsers(answers.page, answers.limit, answers.filter);
      spinner.stop();
      
      this.displayUsers(users);
    } catch (error) {
      spinner.fail(chalk.red(`Failed to load users: ${error.message}`));
    }
  }

  displayUsers(users) {
    if (!users.users || users.users.length === 0) {
      console.log(chalk.yellow('No users found'));
      return;
    }

    const table = new Table({
      head: ['ID', 'Username', 'Email', 'Role', 'Premium', 'Status', 'Joined'],
      colWidths: [8, 15, 25, 10, 10, 10, 12]
    });

    users.users.forEach(user => {
      table.push([
        user.id,
        user.username,
        user.email.length > 22 ? user.email.substring(0, 19) + '...' : user.email,
        user.role || 'user',
        user.is_premium ? '⭐' : '○',
        user.status === 'banned' ? '🚫' : '✅',
        format(new Date(user.created_at), 'MM/dd/yy')
      ]);
    });

    console.log(table.toString());
    console.log(chalk.blue(`\nShowing ${users.users.length} of ${users.total} users (Page ${users.page})`));
  }

  async banUser() {
    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'userId',
        message: 'User ID to ban:',
        validate: input => input.length > 0 || 'User ID is required'
      },
      {
        type: 'list',
        name: 'reason',
        message: 'Ban reason:',
        choices: [
          'Spam/Abuse',
          'Harassment',
          'Inappropriate Content',
          'Terms of Service Violation',
          'Fraud/Scam',
          'Multiple Account Violations',
          'Other'
        ]
      },
      {
        type: 'input',
        name: 'customReason',
        message: 'Custom reason (optional):',
        when: answers => answers.reason === 'Other'
      },
      {
        type: 'list',
        name: 'duration',
        message: 'Ban duration:',
        choices: [
          { name: 'Permanent', value: 'permanent' },
          { name: '30 Days', value: '30d' },
          { name: '7 Days', value: '7d' },
          { name: '24 Hours', value: '24h' }
        ]
      },
      {
        type: 'confirm',
        name: 'confirm',
        message: 'Confirm ban action?',
        default: false
      }
    ]);

    if (!answers.confirm) {
      console.log(chalk.yellow('Ban action cancelled'));
      return;
    }

    const spinner = ora('Banning user...').start();
    try {
      const reason = answers.customReason || answers.reason;
      await this.client.banUser(answers.userId, reason, answers.duration);
      spinner.succeed(chalk.green('✓ User banned successfully'));
    } catch (error) {
      spinner.fail(chalk.red(`Ban failed: ${error.message}`));
    }
  }

  async showPlatformStats() {
    const spinner = ora('Loading platform statistics...').start();
    try {
      const [summary, trends, boroughs] = await Promise.all([
        this.client.getPlatformSummary(),
        this.client.getTrends(),
        this.client.getBoroughStats()
      ]);
      
      spinner.stop();
      
      console.log(chalk.yellow('\n=== Platform Statistics ===\n'));

      // Summary Stats
      const summaryTable = new Table({
        head: ['Metric', 'Value'],
        colWidths: [25, 15]
      });

      summaryTable.push(
        ['Total Users', summary.total_users?.toLocaleString() || '0'],
        ['Active Users (30d)', summary.active_users_30d?.toLocaleString() || '0'],
        ['Premium Users', summary.premium_users?.toLocaleString() || '0'],
        ['Total Profiles', summary.total_profiles?.toLocaleString() || '0'],
        ['Total Ratings', summary.total_ratings?.toLocaleString() || '0'],
        ['Total Burns', summary.total_burns?.toLocaleString() || '0'],
        ['Active Battles', summary.active_battles?.toLocaleString() || '0'],
        ['Avg Daily Signups', summary.avg_daily_signups?.toFixed(1) || '0'],
        ['Revenue (Monthly)', `$${summary.monthly_revenue?.toLocaleString() || '0'}`]
      );

      console.log(summaryTable.toString());

      // Top Metro Areas
      if (boroughs?.data) {
        console.log(chalk.blue('\n--- Top Metro Areas ---'));
        const metroTable = new Table({
          head: ['Metro Area', 'Profiles', 'Burns', 'Active Users'],
          colWidths: [20, 12, 10, 15]
        });

        boroughs.data.slice(0, 10).forEach(metro => {
          metroTable.push([
            metro.name,
            metro.profile_count?.toLocaleString() || '0',
            metro.burn_count?.toLocaleString() || '0',
            metro.active_users?.toLocaleString() || '0'
          ]);
        });

        console.log(metroTable.toString());
      }

      // Recent Trends
      if (trends?.data) {
        console.log(chalk.blue('\n--- Monthly Trends (Last 6 Months) ---'));
        const trendsTable = new Table({
          head: ['Month', 'New Users', 'New Profiles', 'New Burns', 'Revenue'],
          colWidths: [12, 12, 15, 12, 12]
        });

        trends.data.slice(-6).forEach(trend => {
          trendsTable.push([
            format(new Date(trend.month), 'MMM yyyy'),
            trend.new_users?.toLocaleString() || '0',
            trend.new_profiles?.toLocaleString() || '0',
            trend.new_burns?.toLocaleString() || '0',
            `$${trend.revenue?.toLocaleString() || '0'}`
          ]);
        });

        console.log(trendsTable.toString());
      }

    } catch (error) {
      spinner.fail(chalk.red(`Failed to load stats: ${error.message}`));
    }
  }

  async contentModeration() {
    const { action } = await inquirer.prompt([
      {
        type: 'list',
        name: 'action',
        message: 'Content Moderation:',
        choices: [
          { name: '📋 Pending Reviews', value: 'pending' },
          { name: '🚨 Reported Content', value: 'reported' },
          { name: '🔍 Review Profile', value: 'review_profile' },
          { name: '🗑️ Delete Content', value: 'delete' },
          { name: '✅ Approve Content', value: 'approve' },
          { name: '⚠️ Flag for Review', value: 'flag' },
          { name: '⬅️ Back', value: 'back' }
        ]
      }
    ]);

    switch (action) {
      case 'pending':
        await this.showPendingReviews();
        break;
      case 'reported':
        await this.showReportedContent();
        break;
      case 'review_profile':
        await this.reviewProfile();
        break;
      case 'delete':
        await this.deleteContent();
        break;
      case 'approve':
        await this.approveContent();
        break;
      case 'flag':
        await this.flagContent();
        break;
      case 'back':
        return;
    }
  }

  async deleteContent() {
    const { contentType } = await inquirer.prompt([
      {
        type: 'list',
        name: 'contentType',
        message: 'Content type to delete:',
        choices: [
          { name: 'Profile', value: 'profile' },
          { name: 'Burn Story', value: 'burn' },
          { name: 'Rating/Review', value: 'rating' },
          { name: 'User Comment', value: 'comment' }
        ]
      }
    ]);

    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'contentId',
        message: `${contentType} ID to delete:`,
        validate: input => input.length > 0 || 'Content ID is required'
      },
      {
        type: 'list',
        name: 'reason',
        message: 'Deletion reason:',
        choices: [
          'Terms of Service Violation',
          'Inappropriate Content',
          'Spam/Abuse',
          'False Information',
          'Copyright Violation',
          'Legal Request',
          'Other'
        ]
      },
      {
        type: 'input',
        name: 'customReason',
        message: 'Custom reason:',
        when: answers => answers.reason === 'Other'
      },
      {
        type: 'confirm',
        name: 'confirm',
        message: `Confirm deletion of ${contentType}?`,
        default: false
      }
    ]);

    if (!answers.confirm) {
      console.log(chalk.yellow('Deletion cancelled'));
      return;
    }

    const spinner = ora(`Deleting ${contentType}...`).start();
    try {
      const reason = answers.customReason || answers.reason;
      
      switch (contentType) {
        case 'profile':
          await this.client.deleteProfile(answers.contentId, reason);
          break;
        case 'burn':
          await this.client.deleteBurn(answers.contentId, reason);
          break;
        case 'rating':
          await this.client.deleteRating(answers.contentId, reason);
          break;
        case 'comment':
          await this.client.deleteComment(answers.contentId, reason);
          break;
      }
      
      spinner.succeed(chalk.green(`✓ ${contentType} deleted successfully`));
    } catch (error) {
      spinner.fail(chalk.red(`Deletion failed: ${error.message}`));
    }
  }

  async battleManagement() {
    const { action } = await inquirer.prompt([
      {
        type: 'list',
        name: 'action',
        message: 'Battle Management:',
        choices: [
          { name: '📋 Active Battles', value: 'active' },
          { name: '🏆 Battle Leaderboard', value: 'leaderboard' },
          { name: '⚔️ Create Battle', value: 'create' },
          { name: '🛑 End Battle', value: 'end' },
          { name: '📊 Battle Statistics', value: 'stats' },
          { name: '⬅️ Back', value: 'back' }
        ]
      }
    ]);

    switch (action) {
      case 'active':
        await this.showActiveBattles();
        break;
      case 'leaderboard':
        await this.showBattleLeaderboard();
        break;
      case 'create':
        await this.createBattle();
        break;
      case 'end':
        await this.endBattle();
        break;
      case 'stats':
        await this.showBattleStats();
        break;
      case 'back':
        return;
    }
  }

  async showActiveBattles() {
    const spinner = ora('Loading active battles...').start();
    try {
      const battles = await this.client.getBattles();
      spinner.stop();

      if (battles.length === 0) {
        console.log(chalk.yellow('No active battles found'));
        return;
      }

      const table = new Table({
        head: ['ID', 'Metro 1', 'Metro 2', 'Score 1', 'Score 2', 'Participants', 'Ends'],
        colWidths: [12, 18, 18, 10, 10, 15, 12]
      });

      battles.forEach(battle => {
        const metro1Key = Object.keys(battle.scores)[0];
        const metro2Key = Object.keys(battle.scores)[1];
        const totalParticipants = (battle.participants[metro1Key]?.length || 0) + 
                                 (battle.participants[metro2Key]?.length || 0);

        table.push([
          battle.id.substring(0, 8) + '...',
          battle.metro1.name.length > 15 ? battle.metro1.name.substring(0, 12) + '...' : battle.metro1.name,
          battle.metro2.name.length > 15 ? battle.metro2.name.substring(0, 12) + '...' : battle.metro2.name,
          battle.scores[metro1Key]?.toLocaleString() || '0',
          battle.scores[metro2Key]?.toLocaleString() || '0',
          totalParticipants,
          format(new Date(battle.endTime), 'MM/dd')
        ]);
      });

      console.log(table.toString());
    } catch (error) {
      spinner.fail(chalk.red(`Failed to load battles: ${error.message}`));
    }
  }

  async viewReports() {
    const spinner = ora('Loading reports...').start();
    try {
      const reports = await this.client.getContentReports();
      spinner.stop();

      if (!reports || reports.length === 0) {
        console.log(chalk.yellow('No reports found'));
        return;
      }

      const table = new Table({
        head: ['ID', 'Type', 'Content ID', 'Reporter', 'Reason', 'Status', 'Date'],
        colWidths: [8, 10, 12, 15, 20, 10, 12]
      });

      reports.forEach(report => {
        table.push([
          report.id,
          report.content_type,
          report.content_id,
          report.reporter_username || 'Anonymous',
          report.reason.length > 18 ? report.reason.substring(0, 15) + '...' : report.reason,
          report.status,
          format(new Date(report.created_at), 'MM/dd/yy')
        ]);
      });

      console.log(table.toString());
      console.log(chalk.blue(`\nTotal reports: ${reports.length}`));
    } catch (error) {
      spinner.fail(chalk.red(`Failed to load reports: ${error.message}`));
    }
  }

  async securityMonitoring() {
    const spinner = ora('Loading security data...').start();
    try {
      const [loginAttempts, suspiciousActivity, blockedIPs] = await Promise.all([
        this.client.getFailedLoginAttempts(),
        this.client.getSuspiciousActivity(),
        this.client.getBlockedIPs()
      ]);

      spinner.stop();

      console.log(chalk.yellow('\n=== Security Monitoring ===\n'));

      // Failed Login Attempts
      if (loginAttempts && loginAttempts.length > 0) {
        console.log(chalk.blue('--- Recent Failed Login Attempts ---'));
        const loginTable = new Table({
          head: ['IP Address', 'Username', 'Attempts', 'Last Attempt'],
          colWidths: [18, 15, 12, 15]
        });

        loginAttempts.slice(0, 10).forEach(attempt => {
          loginTable.push([
            attempt.ip_address,
            attempt.username || 'N/A',
            attempt.attempt_count,
            format(new Date(attempt.last_attempt), 'MM/dd HH:mm')
          ]);
        });

        console.log(loginTable.toString());
      }

      // Suspicious Activity
      if (suspiciousActivity && suspiciousActivity.length > 0) {
        console.log(chalk.blue('\n--- Suspicious Activity ---'));
        const activityTable = new Table({
          head: ['Type', 'User/IP', 'Description', 'Severity', 'Date'],
          colWidths: [15, 15, 30, 10, 15]
        });

        suspiciousActivity.slice(0, 10).forEach(activity => {
          activityTable.push([
            activity.type,
            activity.identifier,
            activity.description.length > 28 ? activity.description.substring(0, 25) + '...' : activity.description,
            activity.severity,
            format(new Date(activity.detected_at), 'MM/dd HH:mm')
          ]);
        });

        console.log(activityTable.toString());
      }

      // Blocked IPs
      if (blockedIPs && blockedIPs.length > 0) {
        console.log(chalk.blue('\n--- Blocked IP Addresses ---'));
        const ipTable = new Table({
          head: ['IP Address', 'Reason', 'Blocked Date', 'Expires'],
          colWidths: [18, 25, 15, 15]
        });

        blockedIPs.slice(0, 10).forEach(ip => {
          ipTable.push([
            ip.ip_address,
            ip.reason.length > 23 ? ip.reason.substring(0, 20) + '...' : ip.reason,
            format(new Date(ip.blocked_at), 'MM/dd/yy'),
            ip.expires_at ? format(new Date(ip.expires_at), 'MM/dd/yy') : 'Never'
          ]);
        });

        console.log(ipTable.toString());
      }

    } catch (error) {
      spinner.fail(chalk.red(`Failed to load security data: ${error.message}`));
    }
  }
}