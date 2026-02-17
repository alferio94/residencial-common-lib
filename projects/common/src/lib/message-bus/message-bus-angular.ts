import { Directive, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { getMessageBus, MfeEventType, MfeEventPayloadMap, MfeSubscription } from './message-bus';

@Directive({ selector: '[mfeEventListener]', standalone: true })
export class MfeEventListenerDirective implements OnInit, OnDestroy {
  @Input('mfeEventListener') eventType!: MfeEventType;
  @Output() mfeEvent = new EventEmitter<MfeEventPayloadMap[MfeEventType]>();

  private sub?: MfeSubscription;

  ngOnInit(): void {
    this.sub = getMessageBus().subscribe(this.eventType, (payload) => this.mfeEvent.emit(payload));
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}

@Directive({ selector: '[mfeEventEmitter]', standalone: true })
export class MfeEventEmitterDirective {
  @Input('mfeEventEmitter') eventType!: MfeEventType;
  @Input() mfePayload: MfeEventPayloadMap[MfeEventType] | undefined;

  emit(): void {
    if (this.eventType !== undefined && this.mfePayload !== undefined) {
      getMessageBus().publish(
        this.eventType,
        this.mfePayload as MfeEventPayloadMap[typeof this.eventType],
      );
    }
  }
}

export function injectMessageBus() {
  return getMessageBus();
}
