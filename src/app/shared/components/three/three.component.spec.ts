import { TestBed } from '@angular/core/testing';
import { afterEach, expect, it, describe, vi } from 'vitest';
import { ThreeComponent } from './three.component';

describe('ThreeComponent', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('waits for consent under reduced motion and cancels pending work on navigation', () => {
    const idle = vi.fn(() => 42);
    const cancel = vi.fn();
    const disconnect = vi.fn();
    vi.stubGlobal('requestIdleCallback', idle);
    vi.stubGlobal('cancelIdleCallback', cancel);
    vi.stubGlobal('matchMedia', () => Object.assign(new EventTarget(), { matches: true }));
    vi.stubGlobal('IntersectionObserver', class {
      constructor(private callback: (entries: { isIntersecting: boolean }[]) => void) {}
      observe() { this.callback([{ isIntersecting: true }]); }
      disconnect = disconnect;
    });

    const fixture = TestBed.createComponent(ThreeComponent);
    fixture.detectChanges();
    fixture.detectChanges();
    expect(idle).not.toHaveBeenCalled();
    expect(fixture.nativeElement.querySelector('canvas').hidden).toBe(true);
    fixture.nativeElement.querySelector('button').click();
    expect(idle).toHaveBeenCalledOnce();
    fixture.destroy();
    expect(cancel).toHaveBeenCalledWith(42);
    expect(disconnect).toHaveBeenCalledOnce();
  });
});
