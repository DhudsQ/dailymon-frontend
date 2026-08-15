import { CaptureAllowance } from '../domain/capture-allowance';
import { CaptureAllowanceResource } from './captures-response';

export class CaptureAllowanceAssembler {
  toEntityFromResource(resource: CaptureAllowanceResource): CaptureAllowance {
    return new CaptureAllowance(resource.remainingCaptures, new Date(resource.resetsAt));
  }
}
