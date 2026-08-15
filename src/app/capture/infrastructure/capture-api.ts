import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Capture } from '../domain/capture';
import { CaptureAllowance } from '../domain/capture-allowance';
import { CaptureHistory } from '../domain/capture-history';
import { Roulette } from '../domain/roulette';
import { CaptureAssembler } from './capture-assembler';
import { CaptureAllowanceAssembler } from './capture-allowance-assembler';
import { CaptureHistoryAssembler } from './capture-history-assembler';
import { RouletteAssembler } from './roulette-assembler';
import {
  CaptureResource,
  CaptureAllowanceResource,
  CaptureHistoryResource,
  RouletteResource,
} from './captures-response';

@Injectable({ providedIn: 'root' })
export class CaptureApi {
  private readonly baseUrl = environment.platformProviderApiBaseUrl;

  private readonly captureAssembler = new CaptureAssembler();
  private readonly allowanceAssembler = new CaptureAllowanceAssembler();
  private readonly historyAssembler = new CaptureHistoryAssembler();
  private readonly rouletteAssembler = new RouletteAssembler();

  constructor(private http: HttpClient) {}

  getRoulette(): Observable<Roulette> {
    const url = `${this.baseUrl}${environment.platformProviderRouletteEndpointPath}`;
    return this.http
      .get<RouletteResource>(url)
      .pipe(map((resource) => this.rouletteAssembler.toEntityFromResource(resource)));
  }

  getHistory(): Observable<CaptureHistory[]> {
    const url = `${this.baseUrl}${environment.platformProviderCapturesHistoryEndpointPath}`;
    return this.http
      .get<CaptureHistoryResource[]>(url)
      .pipe(map((resources) => this.historyAssembler.toEntitiesFromResources(resources)));
  }

  capture(pokemonId: number): Observable<Capture> {
    const url = `${this.baseUrl}${environment.platformProviderCapturesEndpointPath}`;
    return this.http
      .post<CaptureResource>(url, { pokemonId })
      .pipe(map((resource) => this.captureAssembler.toEntityFromResource(resource)));
  }

  getAllowance(): Observable<CaptureAllowance> {
    const url = `${this.baseUrl}${environment.platformProviderAllowanceEndpointPath}`;
    return this.http
      .get<CaptureAllowanceResource>(url)
      .pipe(map((resource) => this.allowanceAssembler.toEntityFromResource(resource)));
  }
}
