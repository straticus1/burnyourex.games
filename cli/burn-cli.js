#!/usr/bin/env node

import { program } from 'commander';
import chalk from 'chalk';
import inquirer from 'inquirer';
import ora from 'ora';
import Table from 'cli-table3';
import figlet from 'figlet';
import { BurnCLIClient } from './src/BurnCLIClient.js';
import { TestRunner } from './src/TestRunner.js';
import { AdminCommands } from './src/AdminCommands.js';
import { UserCommands } from './src/UserCommands.js';

class BurnCLI {
  constructor() {
    this.client = new BurnCLIClient();
    this.testRunner = new TestRunner(this.client);
    this.adminCommands = new AdminCommands(this.client);
    this.userCommands = new UserCommands(this.client);
    this.setupCommands();
  }

  async showBanner() {
    console.log(chalk.red(figlet.textSync('Burn Your Ex', { font: 'Speed' })));
    console.log(chalk.yellow('🔥 CLI Client for burnyourex.games 🔥\n'));
  }

  setupCommands() {
    program
      .name('burn-cli')
      .description('CLI client for burnyourex.games platform')
      .version('1.0.0');

    // Authentication Commands
    program
      .command('login')
      .description('Login as user or admin')
      .option('-a, --admin', 'Login as admin')
      .option('-u, --username <username>', 'Username')
      .option('-p, --password <password>', 'Password')
      .action(async (options) => {
        await this.handleLogin(options);
      });

    program
      .command('logout')
      .description('Logout current user')
      .action(async () => {
        await this.client.logout();
        console.log(chalk.green('✓ Logged out successfully'));
      });

    program
      .command('whoami')
      .description('Show current user info')
      .action(async () => {
        const user = await this.client.getCurrentUser();
        if (user) {
          console.log(chalk.blue(`Logged in as: ${user.username} (${user.role})`));
          console.log(chalk.gray(`User ID: ${user.id}`));
          console.log(chalk.gray(`Premium: ${user.is_premium ? 'Yes' : 'No'}`));
        } else {
          console.log(chalk.red('Not logged in'));
        }
      });

    // Metro & Battle Commands
    program
      .command('metros')
      .description('List all available metro areas')
      .option('-s, --search <query>', 'Search metros by name')
      .option('-t, --top [number]', 'Show top metros by population', '10')
      .option('-f, --florida', 'Show only Florida metros')
      .action(async (options) => {
        await this.handleMetrosList(options);
      });

    program
      .command('battles')
      .description('Battle management')
      .option('-l, --list', 'List active battles')
      .option('-c, --create <metro1> <metro2>', 'Create battle between metros')
      .option('-j, --join <battleId>', 'Join a battle')
      .option('-s, --stats <battleId>', 'Show battle statistics')
      .action(async (options) => {
        await this.handleBattles(options);
      });

    // Burn Commands
    program
      .command('burn')
      .description('Submit a burn story')
      .option('-t, --title <title>', 'Burn title')
      .option('-s, --story <story>', 'Burn story')
      .option('-c, --category <category>', 'Category (cheating, ghosting, etc.)')
      .option('-m, --metro <metro>', 'Metro area')
      .option('-i, --interactive', 'Interactive mode')
      .action(async (options) => {
        await this.handleBurnSubmission(options);
      });

    program
      .command('profile')
      .description('Profile management')
      .option('-s, --search <query>', 'Search profiles')
      .option('-r, --rate <id> <rating>', 'Rate a profile (1-10)')
      .option('-v, --view <id>', 'View profile details')
      .option('-c, --create', 'Create new profile')
      .action(async (options) => {
        await this.handleProfileCommands(options);
      });

    // Testing Commands
    program
      .command('test')
      .description('Run end-to-end tests')
      .option('-a, --all', 'Run all tests')
      .option('-u, --unit', 'Run unit tests')
      .option('-i, --integration', 'Run integration tests')
      .option('-e, --e2e', 'Run end-to-end tests')
      .option('-s, --stress', 'Run stress tests')
      .option('-v, --verbose', 'Verbose output')
      .action(async (options) => {
        await this.handleTesting(options);
      });

    // Admin Commands
    program
      .command('admin')
      .description('Admin commands (requires admin login)')
      .option('-u, --users', 'List all users')
      .option('-b, --ban <userId>', 'Ban user')
      .option('-d, --delete <profileId>', 'Delete profile')
      .option('-s, --stats', 'Platform statistics')
      .option('-m, --moderate <contentId>', 'Moderate content')
      .option('-r, --reports', 'View reports')
      .action(async (options) => {
        await this.handleAdminCommands(options);
      });

    // Analytics Commands
    program
      .command('analytics')
      .description('View platform analytics')
      .option('-s, --summary', 'Platform summary')
      .option('-m, --metros', 'Metro statistics')
      .option('-t, --trends', 'Usage trends')
      .option('-r, --ratings', 'Rating distribution')
      .action(async (options) => {
        await this.handleAnalytics(options);
      });

    // Interactive Mode
    program
      .command('interactive')
      .alias('i')
      .description('Start interactive mode')
      .action(async () => {
        await this.startInteractiveMode();
      });

    // Configuration
    program
      .command('config')
      .description('Configuration management')
      .option('-s, --set <key> <value>', 'Set configuration value')
      .option('-g, --get <key>', 'Get configuration value')
      .option('-l, --list', 'List all configuration')
      .option('-r, --reset', 'Reset to defaults')
      .action(async (options) => {
        await this.handleConfig(options);
      });
  }

  async handleLogin(options) {
    let username = options.username;
    let password = options.password;
    const isAdmin = options.admin;

    if (!username || !password) {
      const answers = await inquirer.prompt([
        {
          type: 'input',
          name: 'username',
          message: `Enter ${isAdmin ? 'admin' : 'user'} username:`,
          when: !username
        },
        {
          type: 'password',
          name: 'password',
          message: 'Enter password:',
          mask: '*',
          when: !password
        }
      ]);
      username = username || answers.username;
      password = password || answers.password;
    }

    const spinner = ora('Logging in...').start();
    try {
      const result = await this.client.login(username, password, isAdmin);
      spinner.succeed(chalk.green(`✓ Logged in successfully as ${result.username}`));
      
      if (result.is_premium) {
        console.log(chalk.yellow('🌟 Premium user - Enhanced features available'));
      }
    } catch (error) {
      spinner.fail(chalk.red(`✗ Login failed: ${error.message}`));
    }
  }

  async handleMetrosList(options) {
    const spinner = ora('Loading metro areas...').start();
    try {
      const metros = await this.client.getMetroAreas(options);
      spinner.stop();

      const table = new Table({
        head: ['Key', 'Name', 'State', 'Population', 'Cities (sample)'],
        colWidths: [20, 30, 12, 15, 40]
      });

      metros.forEach(metro => {
        const cities = metro.cities.slice(0, 3).join(', ') + 
                      (metro.cities.length > 3 ? '...' : '');
        table.push([
          metro.key,
          metro.name,
          metro.state,
          metro.population.toLocaleString(),
          cities
        ]);
      });

      console.log(table.toString());
      console.log(chalk.blue(`\nShowing ${metros.length} metro areas`));
    } catch (error) {
      spinner.fail(chalk.red(`✗ Error: ${error.message}`));
    }
  }

  async handleBattles(options) {
    if (options.list) {
      await this.listBattles();
    } else if (options.create) {
      await this.createBattle(options.create);
    } else if (options.join) {
      await this.joinBattle(options.join);
    } else if (options.stats) {
      await this.showBattleStats(options.stats);
    } else {
      console.log(chalk.yellow('Use --list, --create, --join, or --stats'));
    }
  }

  async handleBurnSubmission(options) {
    if (options.interactive) {
      await this.interactiveBurnSubmission();
    } else {
      await this.submitBurn(options);
    }
  }

  async interactiveBurnSubmission() {
    console.log(chalk.yellow('\n🔥 Interactive Burn Submission 🔥\n'));
    
    const metros = await this.client.getMetroAreas();
    const metroChoices = metros.map(m => ({ name: m.name, value: m.key }));
    
    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'title',
        message: 'Burn title:',
        validate: input => input.length > 0 || 'Title is required'
      },
      {
        type: 'list',
        name: 'category',
        message: 'Category:',
        choices: [
          'cheating',
          'ghosting',
          'catfishing', 
          'inappropriate_behavior',
          'abusive',
          'lying',
          'manipulation',
          'financial_abuse'
        ]
      },
      {
        type: 'list',
        name: 'metro',
        message: 'Metro area:',
        choices: metroChoices,
        pageSize: 15
      },
      {
        type: 'editor',
        name: 'story',
        message: 'Your burn story (will open editor):',
        validate: input => input.length > 50 || 'Story must be at least 50 characters'
      },
      {
        type: 'confirm',
        name: 'submit',
        message: 'Submit this burn?',
        default: true
      }
    ]);

    if (answers.submit) {
      const spinner = ora('Submitting burn...').start();
      try {
        const result = await this.client.submitBurn(answers);
        spinner.succeed(chalk.green(`✓ Burn submitted successfully! Score: ${result.score}`));
      } catch (error) {
        spinner.fail(chalk.red(`✗ Error: ${error.message}`));
      }
    } else {
      console.log(chalk.yellow('Burn submission cancelled'));
    }
  }

  async handleTesting(options) {
    console.log(chalk.blue('\n🧪 Running Tests 🧪\n'));
    
    if (options.all || options.unit) {
      await this.testRunner.runUnitTests(options.verbose);
    }
    if (options.all || options.integration) {
      await this.testRunner.runIntegrationTests(options.verbose);
    }
    if (options.all || options.e2e) {
      await this.testRunner.runE2ETests(options.verbose);
    }
    if (options.stress) {
      await this.testRunner.runStressTests(options.verbose);
    }
    if (!options.all && !options.unit && !options.integration && !options.e2e && !options.stress) {
      await this.testRunner.runAllTests(options.verbose);
    }
  }

  async handleAdminCommands(options) {
    const currentUser = await this.client.getCurrentUser();
    if (!currentUser || currentUser.role !== 'admin') {
      console.log(chalk.red('✗ Admin access required'));
      return;
    }

    if (options.users) {
      await this.adminCommands.listUsers();
    } else if (options.ban) {
      await this.adminCommands.banUser(options.ban);
    } else if (options.delete) {
      await this.adminCommands.deleteProfile(options.delete);
    } else if (options.stats) {
      await this.adminCommands.showPlatformStats();
    } else if (options.moderate) {
      await this.adminCommands.moderateContent(options.moderate);
    } else if (options.reports) {
      await this.adminCommands.viewReports();
    } else {
      console.log(chalk.yellow('Use --users, --ban, --delete, --stats, --moderate, or --reports'));
    }
  }

  async handleAnalytics(options) {
    if (options.summary) {
      await this.showAnalyticsSummary();
    } else if (options.metros) {
      await this.showMetroStats();
    } else if (options.trends) {
      await this.showTrends();
    } else if (options.ratings) {
      await this.showRatingDistribution();
    } else {
      await this.showAnalyticsSummary();
    }
  }

  async startInteractiveMode() {
    await this.showBanner();
    
    while (true) {
      const { action } = await inquirer.prompt([
        {
          type: 'list',
          name: 'action',
          message: 'What would you like to do?',
          choices: [
            { name: '🔑 Login/Logout', value: 'auth' },
            { name: '🏙️ View Metro Areas', value: 'metros' },
            { name: '⚔️ Battle Management', value: 'battles' },
            { name: '🔥 Submit Burn', value: 'burn' },
            { name: '👤 Profile Management', value: 'profile' },
            { name: '📊 Analytics', value: 'analytics' },
            { name: '🧪 Run Tests', value: 'test' },
            { name: '👑 Admin Commands', value: 'admin' },
            { name: '⚙️ Configuration', value: 'config' },
            { name: '❌ Exit', value: 'exit' }
          ]
        }
      ]);

      if (action === 'exit') break;
      await this.handleInteractiveAction(action);
    }
    
    console.log(chalk.green('👋 Goodbye!'));
  }

  async handleInteractiveAction(action) {
    try {
      switch (action) {
        case 'auth':
          await this.interactiveAuth();
          break;
        case 'metros':
          await this.handleMetrosList({});
          break;
        case 'battles':
          await this.interactiveBattles();
          break;
        case 'burn':
          await this.interactiveBurnSubmission();
          break;
        case 'profile':
          await this.interactiveProfile();
          break;
        case 'analytics':
          await this.interactiveAnalytics();
          break;
        case 'test':
          await this.interactiveTesting();
          break;
        case 'admin':
          await this.interactiveAdmin();
          break;
        case 'config':
          await this.interactiveConfig();
          break;
      }
    } catch (error) {
      console.log(chalk.red(`Error: ${error.message}`));
    }
    
    console.log(); // Add spacing
  }

  async run() {
    try {
      await program.parseAsync(process.argv);
    } catch (error) {
      console.error(chalk.red(`Error: ${error.message}`));
      process.exit(1);
    }
  }
}

// Run CLI if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  const cli = new BurnCLI();
  await cli.run();
}

export { BurnCLI };