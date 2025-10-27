'use client'

import { useState } from 'react'

interface Player {
  id: number
  name: string
  game: string
  rank: string
  region: string
  role: string
  lookingForTeam: boolean
}

interface Tournament {
  id: number
  name: string
  game: string
  prize: string
  date: string
  slots: string
}

const games = ['Valorant', 'CS2', 'League of Legends', 'Dota 2', 'Rocket League', 'Apex Legends']
const regions = ['NA', 'EU', 'ASIA', 'OCE', 'SA']

export default function Home() {
  const [activeTab, setActiveTab] = useState<'players' | 'tournaments' | 'profile'>('players')
  const [selectedGame, setSelectedGame] = useState<string>('All')

  const players: Player[] = [
    { id: 1, name: 'ShadowKing', game: 'Valorant', rank: 'Immortal 3', region: 'NA', role: 'Duelist', lookingForTeam: true },
    { id: 2, name: 'ProdigyX', game: 'CS2', rank: 'Global Elite', region: 'EU', role: 'AWPer', lookingForTeam: true },
    { id: 3, name: 'NeonStrike', game: 'League of Legends', rank: 'Challenger', region: 'ASIA', role: 'Mid', lookingForTeam: false },
    { id: 4, name: 'PhantomAce', game: 'Valorant', rank: 'Radiant', region: 'EU', role: 'Controller', lookingForTeam: true },
    { id: 5, name: 'TitanGG', game: 'Dota 2', rank: 'Immortal', region: 'NA', role: 'Carry', lookingForTeam: true },
    { id: 6, name: 'BlazeRunner', game: 'Rocket League', rank: 'Grand Champion', region: 'OCE', role: 'Striker', lookingForTeam: false },
  ]

  const tournaments: Tournament[] = [
    { id: 1, name: 'Valorant Champions Circuit', game: 'Valorant', prize: '$50,000', date: '2025-11-15', slots: '32/64' },
    { id: 2, name: 'CS2 Masters League', game: 'CS2', prize: '$100,000', date: '2025-11-20', slots: '16/32' },
    { id: 3, name: 'LoL Regional Finals', game: 'League of Legends', prize: '$75,000', date: '2025-12-01', slots: '8/16' },
    { id: 4, name: 'Apex Legends Showdown', game: 'Apex Legends', prize: '$25,000', date: '2025-11-10', slots: '45/60' },
  ]

  const filteredPlayers = selectedGame === 'All'
    ? players
    : players.filter(p => p.game === selectedGame)

  const filteredTournaments = selectedGame === 'All'
    ? tournaments
    : tournaments.filter(t => t.game === selectedGame)

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark via-dark-light to-dark">
      {/* Navigation */}
      <nav className="border-b border-gray-800 bg-dark/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Esports Hub
              </h1>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={() => setActiveTab('players')}
                className={`px-4 py-2 rounded-lg transition-all ${
                  activeTab === 'players'
                    ? 'bg-primary text-white glow-primary'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                Find Players
              </button>
              <button
                onClick={() => setActiveTab('tournaments')}
                className={`px-4 py-2 rounded-lg transition-all ${
                  activeTab === 'tournaments'
                    ? 'bg-secondary text-white glow-secondary'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                Tournaments
              </button>
              <button
                onClick={() => setActiveTab('profile')}
                className={`px-4 py-2 rounded-lg transition-all ${
                  activeTab === 'profile'
                    ? 'bg-primary text-white glow-primary'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                My Profile
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-pulse">
            Connect. Compete. Conquer.
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Join the ultimate platform for esports players worldwide
          </p>
        </div>
      </div>

      {/* Game Filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-wrap gap-3 justify-center">
          <button
            onClick={() => setSelectedGame('All')}
            className={`px-4 py-2 rounded-lg transition-all ${
              selectedGame === 'All'
                ? 'bg-gradient-to-r from-primary to-secondary text-white glow-primary'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            All Games
          </button>
          {games.map(game => (
            <button
              key={game}
              onClick={() => setSelectedGame(game)}
              className={`px-4 py-2 rounded-lg transition-all ${
                selectedGame === game
                  ? 'bg-gradient-to-r from-primary to-secondary text-white glow-primary'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {game}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {activeTab === 'players' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPlayers.map(player => (
              <div
                key={player.id}
                className="bg-dark-light border border-gray-800 rounded-xl p-6 hover:border-primary transition-all hover:glow-primary"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{player.name}</h3>
                    <p className="text-primary font-semibold">{player.game}</p>
                  </div>
                  {player.lookingForTeam && (
                    <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
                      LFT
                    </span>
                  )}
                </div>
                <div className="space-y-2 text-gray-300">
                  <p><span className="text-gray-500">Rank:</span> {player.rank}</p>
                  <p><span className="text-gray-500">Role:</span> {player.role}</p>
                  <p><span className="text-gray-500">Region:</span> {player.region}</p>
                </div>
                <button className="mt-4 w-full bg-gradient-to-r from-primary to-secondary text-white py-2 rounded-lg hover:opacity-90 transition-all">
                  Connect
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'tournaments' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredTournaments.map(tournament => (
              <div
                key={tournament.id}
                className="bg-dark-light border border-gray-800 rounded-xl p-6 hover:border-secondary transition-all hover:glow-secondary"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{tournament.name}</h3>
                    <p className="text-secondary font-semibold">{tournament.game}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">{tournament.prize}</p>
                    <p className="text-sm text-gray-500">Prize Pool</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4 text-gray-300">
                  <div>
                    <p className="text-gray-500 text-sm">Date</p>
                    <p className="font-semibold">{tournament.date}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Teams</p>
                    <p className="font-semibold">{tournament.slots}</p>
                  </div>
                </div>
                <button className="w-full bg-gradient-to-r from-secondary to-primary text-white py-3 rounded-lg hover:opacity-90 transition-all font-semibold">
                  Register Now
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="max-w-3xl mx-auto">
            <div className="bg-dark-light border border-gray-800 rounded-xl p-8">
              <div className="flex items-center space-x-6 mb-8">
                <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-4xl font-bold">
                  P
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">Your Profile</h2>
                  <p className="text-gray-400">Complete your profile to get started</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-gray-400 mb-2">Player Name</label>
                  <input
                    type="text"
                    placeholder="Enter your gamer tag"
                    className="w-full bg-dark border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">Main Game</label>
                  <select className="w-full bg-dark border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none">
                    <option>Select your main game</option>
                    {games.map(game => <option key={game}>{game}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">Rank</label>
                  <input
                    type="text"
                    placeholder="Your current rank"
                    className="w-full bg-dark border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">Region</label>
                  <select className="w-full bg-dark border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none">
                    <option>Select your region</option>
                    {regions.map(region => <option key={region}>{region}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">Role / Position</label>
                  <input
                    type="text"
                    placeholder="e.g., Duelist, AWPer, Mid"
                    className="w-full bg-dark border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none"
                  />
                </div>

                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="lft"
                    className="w-5 h-5 rounded bg-dark border-gray-700"
                  />
                  <label htmlFor="lft" className="text-gray-300">Looking for Team</label>
                </div>

                <button className="w-full bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-lg hover:opacity-90 transition-all font-semibold text-lg">
                  Save Profile
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 bg-dark/50 backdrop-blur-sm py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500">
          <p>&copy; 2025 Esports Hub. Built for gamers, by gamers.</p>
        </div>
      </footer>
    </div>
  )
}
