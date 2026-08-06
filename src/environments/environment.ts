/**
 * Environment configuration for production.
 * Contains API endpoints and settings for the learning center application.
 */
export const environment = {
  production: true,
  platformProviderApiBaseUrl: 'http://localhost:3000/api/v1',
  platformProviderPokemonsStateEndpointPath: '/pokemons-state',
  platformProviderPokemonsEndpointPath: '/pokemons'
};
