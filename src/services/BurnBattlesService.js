import { METRO_AREAS, getMetroByCity, getTopMetrosByPopulation } from '../../config/metro-areas.js';
import { BURN_CATEGORIES, METRO_BONUSES } from '../config/undateable-api.js';

export class BurnBattlesService {
  constructor() {
    this.battles = new Map();
    this.playerStats = new Map();
    this.seasonData = {
      current: 1,
      startDate: new Date(),
      endDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000) // 90 days
    };
  }

  // Calculate burn score based on undateable.me data
  calculateBurnScore(burnData, metro) {
    const { category, rating, votes_up, votes_down, evidence_count } = burnData;
    
    // Base score from category
    const categoryData = BURN_CATEGORIES[category] || { points: 10, multiplier: 1.0 };
    let score = categoryData.points;

    // Rating multiplier (0-10 scale from undateable.me)
    score *= (rating / 10) * categoryData.multiplier;

    // Community engagement bonus
    const netVotes = votes_up - votes_down;
    score += netVotes * 2;

    // Evidence bonus
    score += evidence_count * 5;

    // Metro area bonus
    const metroBonus = this.getMetroBonus(metro);
    score *= metroBonus;

    return Math.round(score);
  }

  getMetroBonus(metro) {
    if (metro.special) {
      return METRO_BONUSES.special_metro_bonus;
    }

    const population = metro.population;
    if (population > 6000000) return METRO_BONUSES.population_bonus.mega;
    if (population > 3000000) return METRO_BONUSES.population_bonus.large;
    if (population > 1000000) return METRO_BONUSES.population_bonus.medium;
    return METRO_BONUSES.population_bonus.small;
  }

  // Create a burn battle between metro areas
  createBattle(metro1Key, metro2Key, duration = 7 * 24 * 60 * 60 * 1000) { // 7 days default
    const battleId = `${metro1Key}_vs_${metro2Key}_${Date.now()}`;
    const battle = {
      id: battleId,
      metro1: METRO_AREAS[metro1Key],
      metro2: METRO_AREAS[metro2Key],
      startTime: new Date(),
      endTime: new Date(Date.now() + duration),
      status: 'active',
      scores: { [metro1Key]: 0, [metro2Key]: 0 },
      participants: { [metro1Key]: [], [metro2Key]: [] },
      burns: [],
      rewards: this.calculateBattleRewards(metro1Key, metro2Key)
    };

    this.battles.set(battleId, battle);
    return battle;
  }

  calculateBattleRewards(metro1Key, metro2Key) {
    const metro1 = METRO_AREAS[metro1Key];
    const metro2 = METRO_AREAS[metro2Key];
    
    const totalPopulation = metro1.population + metro2.population;
    const baseReward = Math.floor(totalPopulation / 100000); // Scale with population

    return {
      winner: {
        credits: baseReward * 2,
        badges: ['Battle Victor', `${metro1.name} vs ${metro2.name} Champion`],
        title: 'Metro Burn Champion'
      },
      participation: {
        credits: Math.floor(baseReward * 0.1),
        badges: ['Battle Participant'],
        xp: 50
      }
    };
  }

  // Submit a burn to an active battle
  submitBurnToBattle(battleId, playerId, burnData, playerMetro) {
    const battle = this.battles.get(battleId);
    if (!battle || battle.status !== 'active') {
      throw new Error('Battle not found or inactive');
    }

    // Validate player is from one of the competing metros
    const playerMetroKey = Object.keys(METRO_AREAS).find(key => 
      METRO_AREAS[key].cities.includes(playerMetro) ||
      key === playerMetroKey
    );

    if (!playerMetroKey || (playerMetroKey !== Object.keys(battle.scores)[0] && 
                            playerMetroKey !== Object.keys(battle.scores)[1])) {
      throw new Error('Player not from competing metro areas');
    }

    // Calculate burn score
    const metro = METRO_AREAS[playerMetroKey];
    const score = this.calculateBurnScore(burnData, metro);

    // Add to battle
    battle.scores[playerMetroKey] += score;
    battle.participants[playerMetroKey].push(playerId);
    battle.burns.push({
      playerId,
      metro: playerMetroKey,
      score,
      timestamp: new Date(),
      burnData
    });

    this.battles.set(battleId, battle);
    this.updatePlayerStats(playerId, score, playerMetroKey);

    return { score, totalScore: battle.scores[playerMetroKey] };
  }

  updatePlayerStats(playerId, score, metro) {
    if (!this.playerStats.has(playerId)) {
      this.playerStats.set(playerId, {
        totalScore: 0,
        battlesParticipated: 0,
        battlesWon: 0,
        metro: metro,
        achievements: [],
        currentStreak: 0,
        bestStreak: 0
      });
    }

    const stats = this.playerStats.get(playerId);
    stats.totalScore += score;
    stats.battlesParticipated += 1;

    this.playerStats.set(playerId, stats);
  }

  // Get active battles for a metro
  getMetroBattles(metroKey) {
    return Array.from(this.battles.values()).filter(battle => 
      battle.status === 'active' &&
      (Object.keys(battle.scores).includes(metroKey))
    );
  }

  // Get metro leaderboard
  getMetroLeaderboard() {
    const metroScores = {};
    
    // Initialize all metros
    Object.keys(METRO_AREAS).forEach(key => {
      metroScores[key] = {
        name: METRO_AREAS[key].name,
        totalScore: 0,
        activeBattles: 0,
        wins: 0,
        participants: new Set()
      };
    });

    // Calculate scores from battles
    this.battles.forEach(battle => {
      Object.entries(battle.scores).forEach(([metroKey, score]) => {
        if (metroScores[metroKey]) {
          metroScores[metroKey].totalScore += score;
          metroScores[metroKey].participants = new Set([
            ...metroScores[metroKey].participants,
            ...battle.participants[metroKey]
          ]);
          
          if (battle.status === 'active') {
            metroScores[metroKey].activeBattles += 1;
          }
        }
      });
    });

    return Object.entries(metroScores)
      .map(([key, data]) => ({
        metro: key,
        ...data,
        participantCount: data.participants.size,
        avgScorePerParticipant: data.participants.size > 0 ? 
          data.totalScore / data.participants.size : 0
      }))
      .sort((a, b) => b.totalScore - a.totalScore);
  }

  // Get suggested battles based on metro size and activity
  getSuggestedBattles(metroKey, limit = 5) {
    const currentMetro = METRO_AREAS[metroKey];
    const suggestions = [];

    Object.entries(METRO_AREAS).forEach(([key, metro]) => {
      if (key === metroKey) return;

      const populationDiff = Math.abs(currentMetro.population - metro.population);
      const score = this.calculateBattleMatchScore(currentMetro, metro, populationDiff);
      
      suggestions.push({
        metroKey: key,
        metro: metro,
        matchScore: score,
        estimatedDuration: this.estimateBattleDuration(currentMetro, metro)
      });
    });

    return suggestions
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, limit);
  }

  calculateBattleMatchScore(metro1, metro2, populationDiff) {
    // Prefer similar sized metros for fair battles
    let score = 100 - (populationDiff / 100000);
    
    // Bonus for geographic proximity (same state)
    if (metro1.state === metro2.state || 
        metro1.state.includes(metro2.state) || 
        metro2.state.includes(metro1.state)) {
      score += 20;
    }

    // Special bonus for Florida metros
    if ((metro1.state.includes('FL') && metro2.state.includes('FL'))) {
      score += 15;
    }

    // Bonus for special metros
    if (metro1.special || metro2.special) {
      score += 10;
    }

    return Math.max(0, score);
  }

  estimateBattleDuration(metro1, metro2) {
    const avgPopulation = (metro1.population + metro2.population) / 2;
    
    if (avgPopulation > 5000000) return '3-5 days';
    if (avgPopulation > 2000000) return '5-7 days';
    if (avgPopulation > 1000000) return '7-10 days';
    return '10-14 days';
  }
}