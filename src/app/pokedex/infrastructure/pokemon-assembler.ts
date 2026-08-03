import { BaseAssembler } from '../../shared/infrastructure/base-assembler';
import { Pokemon } from '../domain/pokemon';
import { PokemonResource, PokemonResponse } from './pokemons-response';


export class PokemonAssembler implements BaseAssembler<Pokemon, PokemonResource, PokemonResponse>{
  toEntitiesFromResponse(response: PokemonResponse): Pokemon[] {
    return response.pokemons.map(resource => this.toEntityFromResource(resource as PokemonResource));
  }

  toEntityFromResource(resource:PokemonResource):Pokemon{
    return new Pokemon(resource.id, resource.pokedexNumber, resource.name, resource.stats, resource.types, resource.pokemonSprite, resource.description, resource.weight);
  }

  toResourceFromEntity(entity:Pokemon):PokemonResource{
    return {
      id: entity.id,
      pokedexNumber: entity.pokedexNumber,
      name: entity.name,
      stats: entity.stats,
      types: entity.types,
      pokemonSprite: entity.pokemonSprite,
      description: entity.description,
      weight: entity.weight
    };
  }


}
