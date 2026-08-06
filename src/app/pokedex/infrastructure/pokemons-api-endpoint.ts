import { BaseApiEndpoint } from '../../shared/infrastructure/base-api-endpoint';
import { Pokemon } from '../domain/pokemon';
import { PokemonResource, PokemonResponse } from './pokemons-response';
import { PokemonAssembler } from './pokemon-assembler';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

const pokemonsEndpointUrl = `${environment.platformProviderApiBaseUrl}${environment.platformProviderPokemonsEndpointPath}`;


export class PokemonsApiEndpoint extends BaseApiEndpoint<Pokemon, PokemonResource, PokemonResponse, PokemonAssembler>{

  constructor(http: HttpClient){
    super(http, pokemonsEndpointUrl, new PokemonAssembler() );
  }
}
