/**
 * Environment configuration for production.
 * Contains API endpoints and settings for the learning center application.
 */
export const environment = {
  production: true,
  platformProviderApiBaseUrl: 'http://localhost:3000/api/v1',
  platformProviderPokemonsStateEndpointPath: '/pokemonsState',
  platformProviderPokemonsEndpointPath: '/pokemons',
  platformProviderCapturesEndpointPath: '/captures',
  platformProviderAllowanceEndpointPath: '/allowance',
  platformProviderCapturesHistoryEndpointPath: '/history',
  platformProviderPokemonPreviewsEndpointPath: '/previews',
  platformProviderRouletteEndpointPath: '/roulette',
  platformProviderAchievementsEndpointPath: '/achievements',
  platformProviderUnlockedAchievementsEndpointPath: '/unlockedAchievements'
};
