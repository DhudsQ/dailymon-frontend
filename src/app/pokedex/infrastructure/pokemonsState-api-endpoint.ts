import { BaseApiEndpoint } from '../../shared/infrastructure/base-api-endpoint';
import { PokemonState } from '../domain/pokemon-state';
import { PokemonStateResource, PokemonStateResponse } from './pokemonsState-response';
import { PokemonStateAssembler } from './pokemonState-assembler';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';


const pokemonsStateEndpointUrl = `${environment.platformProviderApiBaseUrl}${environment.platformProviderPokemonsStateEndpointPath}`;

export class PokemonsStateApiEndpoint extends BaseApiEndpoint<PokemonState, PokemonStateResource, PokemonStateResponse, PokemonStateAssembler>{
  constructor(http:HttpClient){
    super(http, pokemonsStateEndpointUrl, new PokemonStateAssembler());
  }

}
