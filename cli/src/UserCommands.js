import chalk from 'chalk';
import inquirer from 'inquirer';
import ora from 'ora';
import Table from 'cli-table3';
import { format } from 'date-fns';

export class UserCommands {
  constructor(client) {
    this.client = client;
  }

  async interactiveProfile() {
    const { action } = await inquirer.prompt([
      {
        type: 'list',
        name: 'action',
        message: 'Profile Management:',
        choices: [
          { name: '🔍 Search Profiles', value: 'search' },
          { name: '👁️ View Profile', value: 'view' },
          { name: '⭐ Rate Profile', value: 'rate' },
          { name: '📝 Create Profile', value: 'create' },
          { name: '🔗 Link to Battle', value: 'link' },
          { name: '⬅️ Back', value: 'back' }
        ]
      }
    ]);

    switch (action) {
      case 'search':
        await this.interactiveSearch();
        break;
      case 'view':
        await this.interactiveView();
        break;
      case 'rate':
        await this.interactiveRate();
        break;
      case 'create':
        await this.interactiveCreate();
        break;
      case 'link':
        await this.interactiveLinkToBattle();
        break;
      case 'back':
        return;
    }
  }

  async interactiveSearch() {
    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'query',
        message: 'Search query (name, email, phone):',
        validate: input => input.length > 0 || 'Query is required'
      },
      {
        type: 'list',
        name: 'metro',
        message: 'Metro area (optional):',
        choices: async () => {
          const metros = await this.client.getMetroAreas();
          return [
            { name: 'All Metro Areas', value: null },
            ...metros.map(m => ({ name: m.name, value: m.key }))
          ];
        },
        pageSize: 15
      },
      {
        type: 'number',
        name: 'limit',
        message: 'Number of results:',
        default: 10,
        validate: input => input > 0 && input <= 50 || 'Must be between 1-50'
      }
    ]);

    const spinner = ora('Searching profiles...').start();
    try {
      const results = await this.client.searchProfiles(answers.query, {
        metro: answers.metro,
        limit: answers.limit
      });

      spinner.stop();
      this.displayProfileResults(results);
    } catch (error) {
      spinner.fail(chalk.red(`Search failed: ${error.message}`));
    }
  }

  async interactiveView() {
    const { profileId } = await inquirer.prompt([
      {
        type: 'input',
        name: 'profileId',
        message: 'Profile ID to view:',
        validate: input => input.length > 0 || 'Profile ID is required'
      }
    ]);

    const spinner = ora('Loading profile...').start();
    try {
      const profile = await this.client.getProfile(profileId);
      spinner.stop();
      this.displayProfileDetail(profile);
    } catch (error) {
      spinner.fail(chalk.red(`Failed to load profile: ${error.message}`));
    }
  }

  async interactiveRate() {
    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'profileId',
        message: 'Profile ID to rate:',
        validate: input => input.length > 0 || 'Profile ID is required'
      },
      {
        type: 'number',
        name: 'rating',
        message: 'Rating (1-10):',
        validate: input => input >= 1 && input <= 10 || 'Rating must be 1-10'
      },
      {
        type: 'list',
        name: 'category',
        message: 'Rating category:',
        choices: [
          'overall',
          'communication',
          'honesty',
          'behavior',
          'safety'
        ]
      }
    ]);

    const spinner = ora('Submitting rating...').start();
    try {
      const result = await this.client.rateProfile(
        answers.profileId,
        answers.rating,
        answers.category
      );
      spinner.succeed(chalk.green('✓ Rating submitted successfully'));
      console.log(chalk.blue(`New average rating: ${result.new_average}`));
    } catch (error) {
      spinner.fail(chalk.red(`Rating failed: ${error.message}`));
    }
  }

  async interactiveCreate() {
    console.log(chalk.yellow('\n📝 Create New Profile Report\n'));
    
    const metros = await this.client.getMetroAreas();
    const metroChoices = metros.map(m => ({ name: m.name, value: m.key }));

    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'name',
        message: 'Name or identifier:',
        validate: input => input.length > 0 || 'Name is required'
      },
      {
        type: 'input',
        name: 'email',
        message: 'Email (optional):',
        filter: input => input.trim() || null
      },
      {
        type: 'input',
        name: 'phone',
        message: 'Phone number (optional):',
        filter: input => input.trim() || null
      },
      {
        type: 'checkbox',
        name: 'dating_apps',
        message: 'Dating apps (select all that apply):',
        choices: [
          'tinder',
          'bumble',
          'hinge',
          'okcupid',
          'match',
          'pof',
          'eharmony',
          'zoosk',
          'facebook_dating',
          'other'
        ]
      },
      {
        type: 'checkbox',
        name: 'incident_categories',
        message: 'Incident categories:',
        choices: [
          'ghosting',
          'catfishing',
          'cheating',
          'inappropriate_behavior',
          'abusive',
          'lying',
          'manipulation',
          'financial_abuse'
        ],
        validate: input => input.length > 0 || 'At least one category is required'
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
        name: 'description',
        message: 'Detailed description (will open editor):',
        validate: input => input.length >= 100 || 'Description must be at least 100 characters'
      },
      {
        type: 'input',
        name: 'evidence_urls',
        message: 'Evidence URLs (comma-separated, optional):',
        filter: input => input ? input.split(',').map(url => url.trim()) : []
      },
      {
        type: 'confirm',
        name: 'submit',
        message: 'Submit this profile report?',
        default: true
      }
    ]);

    if (!answers.submit) {
      console.log(chalk.yellow('Profile creation cancelled'));
      return;
    }

    const spinner = ora('Creating profile...').start();
    try {
      const result = await this.client.createProfile({
        name: answers.name,
        email: answers.email,
        phone: answers.phone,
        dating_apps: answers.dating_apps,
        incident_categories: answers.incident_categories,
        metro: answers.metro,
        description: answers.description,
        evidence_urls: answers.evidence_urls
      });

      spinner.succeed(chalk.green('✓ Profile created successfully'));
      console.log(chalk.blue(`Profile ID: ${result.profile_id}`));
      console.log(chalk.blue(`Verification required: ${result.requires_verification ? 'Yes' : 'No'}`));
    } catch (error) {
      spinner.fail(chalk.red(`Profile creation failed: ${error.message}`));
    }
  }

  displayProfileResults(results) {
    if (!results.profiles || results.profiles.length === 0) {
      console.log(chalk.yellow('No profiles found'));
      return;
    }

    const table = new Table({
      head: ['ID', 'Name', 'Metro', 'Rating', 'Categories', 'Created'],
      colWidths: [8, 20, 15, 10, 25, 12]
    });

    results.profiles.forEach(profile => {
      table.push([
        profile.id,
        profile.name.length > 18 ? profile.name.substring(0, 15) + '...' : profile.name,
        profile.borough || profile.metro || 'N/A',
        profile.average_rating ? profile.average_rating.toFixed(1) : 'N/A',
        (profile.incident_categories || []).slice(0, 2).join(', ') + 
          (profile.incident_categories?.length > 2 ? '...' : ''),
        format(new Date(profile.created_at), 'MM/dd/yy')
      ]);
    });

    console.log(table.toString());
    console.log(chalk.blue(`\nShowing ${results.profiles.length} of ${results.total} results`));
  }

  displayProfileDetail(profile) {
    console.log(chalk.yellow(`\n=== Profile Details: ${profile.name} ===\n`));
    
    const detailTable = new Table({
      colWidths: [20, 50]
    });

    detailTable.push(
      ['ID', profile.id],
      ['Name', profile.name],
      ['Email', profile.email || 'Not provided'],
      ['Phone', profile.phone || 'Not provided'],
      ['Metro Area', profile.borough || profile.metro || 'Unknown'],
      ['Average Rating', profile.average_rating ? `${profile.average_rating.toFixed(1)}/10` : 'No ratings'],
      ['Total Ratings', profile.rating_count || 0],
      ['Categories', (profile.incident_categories || []).join(', ')],
      ['Dating Apps', (profile.dating_apps || []).join(', ')],
      ['Created', format(new Date(profile.created_at), 'PPp')],
      ['Updated', format(new Date(profile.updated_at), 'PPp')],
      ['Status', profile.status || 'Active']
    );

    console.log(detailTable.toString());

    if (profile.description) {
      console.log(chalk.blue('\n--- Description ---'));
      console.log(profile.description);
    }

    if (profile.evidence_urls && profile.evidence_urls.length > 0) {
      console.log(chalk.blue('\n--- Evidence ---'));
      profile.evidence_urls.forEach((url, index) => {
        console.log(`${index + 1}. ${url}`);
      });
    }

    if (profile.ratings && profile.ratings.length > 0) {
      console.log(chalk.blue('\n--- Recent Ratings ---'));
      const ratingsTable = new Table({
        head: ['Rating', 'Category', 'Date'],
        colWidths: [10, 20, 15]
      });

      profile.ratings.slice(0, 5).forEach(rating => {
        ratingsTable.push([
          `${rating.rating}/10`,
          rating.category || 'overall',
          format(new Date(rating.created_at), 'MM/dd/yy')
        ]);
      });

      console.log(ratingsTable.toString());
    }
  }

  async interactiveLinkToBattle() {
    const battles = await this.client.getBattles();
    if (battles.length === 0) {
      console.log(chalk.yellow('No active battles found'));
      return;
    }

    const battleChoices = battles.map(battle => ({
      name: `${battle.metro1.name} vs ${battle.metro2.name} (${battle.id})`,
      value: battle.id
    }));

    const answers = await inquirer.prompt([
      {
        type: 'list',
        name: 'battleId',
        message: 'Select battle to link profile:',
        choices: battleChoices
      },
      {
        type: 'input',
        name: 'profileId',
        message: 'Profile ID to link:',
        validate: input => input.length > 0 || 'Profile ID is required'
      }
    ]);

    const spinner = ora('Linking profile to battle...').start();
    try {
      // This would be implemented in the battle service
      await this.client.linkProfileToBattle(answers.battleId, answers.profileId);
      spinner.succeed(chalk.green('✓ Profile linked to battle successfully'));
    } catch (error) {
      spinner.fail(chalk.red(`Link failed: ${error.message}`));
    }
  }

  async showUserStats() {
    const user = await this.client.getCurrentUser();
    if (!user) {
      console.log(chalk.red('Not logged in'));
      return;
    }

    const spinner = ora('Loading user statistics...').start();
    try {
      const stats = await this.client.getUserStats(user.id);
      spinner.stop();

      console.log(chalk.yellow(`\n=== User Statistics: ${user.username} ===\n`));
      
      const statsTable = new Table({
        colWidths: [25, 15]
      });

      statsTable.push(
        ['Profiles Created', stats.profiles_created || 0],
        ['Ratings Given', stats.ratings_given || 0],
        ['Burns Submitted', stats.burns_submitted || 0],
        ['Battle Participation', stats.battles_participated || 0],
        ['Battle Wins', stats.battles_won || 0],
        ['Total Score', stats.total_score || 0],
        ['Current Streak', stats.current_streak || 0],
        ['Best Streak', stats.best_streak || 0],
        ['Member Since', format(new Date(user.created_at), 'PP')]
      );

      console.log(statsTable.toString());

      if (stats.achievements && stats.achievements.length > 0) {
        console.log(chalk.blue('\n--- Achievements ---'));
        stats.achievements.forEach(achievement => {
          console.log(`🏆 ${achievement.name} - ${achievement.description}`);
        });
      }

    } catch (error) {
      spinner.fail(chalk.red(`Failed to load stats: ${error.message}`));
    }
  }
}