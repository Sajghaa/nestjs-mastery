import { Injectable, Scope } from '@nestjs/common';

@Injectable({ scope: Scope.DEFAULT })
export class TrackerService {
  private readonly instanceId = Math.random().toString(36).substring(7);

  constructor() {
    console.log(`[TrackerService] Created new instance: ${this.instanceId}`);
  }

  getInstanceId() {
    return this.instanceId;
  }
}