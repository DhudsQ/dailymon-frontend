/**
 * Environment configuration for development.
 * Contains API endpoints and settings for local development of the learning center application.
 */
export const environment = {
  production: false,
  platformProviderApiBaseUrl: 'http://localhost:8080/api/v1',
  platformProviderPokemonsStateEndpointPath: '/pokemonsState',
  platformProviderPokemonsEndpointPath: '/pokemons',
  platformProviderCapturesEndpointPath: '/captures',
  platformProviderAllowanceEndpointPath: '/captures/allowance',
  platformProviderCapturesHistoryEndpointPath: '/captures/history',
  platformProviderPokemonPreviewsEndpointPath: '/pokemons/previews'
};
