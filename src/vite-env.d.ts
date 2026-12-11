/// <reference types="vite/client" />

declare namespace Matter {
  export type Body = {
    position: { x: number; y: number };
    angle: number;
    isSleeping?: boolean;
    [key: string]: unknown;
  };
  export type Constraint = Record<string, unknown>;
  export type Engine = {
    gravity: { x: number; y: number; scale?: number };
    world: Record<string, unknown>;
    [key: string]: unknown;
  };
  export type World = Record<string, unknown>;
  export type Vector = { x: number; y: number };
}

declare module "matter-js" {
  export const Engine: {
    create: (...args: unknown[]) => Matter.Engine;
    update: (...args: unknown[]) => void;
    clear: (...args: unknown[]) => void;
  };
  export const World: {
    add: (...args: unknown[]) => void;
    remove: (...args: unknown[]) => void;
  };
  export const Bodies: {
    rectangle: (...args: unknown[]) => Matter.Body;
    circle: (...args: unknown[]) => Matter.Body;
  };
  export const Body: {
    setVelocity: (...args: unknown[]) => void;
    setPosition: (...args: unknown[]) => void;
  };
  export const Composite: {
    add: (...args: unknown[]) => void;
    remove: (...args: unknown[]) => void;
    clear: (...args: unknown[]) => void;
  };
  export const Constraint: {
    create: (...args: unknown[]) => Matter.Constraint;
  };
  export const Sleeping: {
    set: (...args: unknown[]) => void;
  };

  const matter: {
    Engine: typeof Engine;
    World: typeof World;
    Bodies: typeof Bodies;
    Body: typeof Body;
    Composite: typeof Composite;
    Constraint: typeof Constraint;
    Sleeping: typeof Sleeping;
  };
  export default matter;
}

declare module "maplibre-gl" {
  export interface Map {
    getContainer: () => HTMLElement;
    jumpTo: (options: Record<string, unknown>) => void;
    flyTo: (options: Record<string, unknown>) => void;
    remove: () => void;
    once: (event: string, listener: (...args: unknown[]) => void) => void;
  }
  export interface StyleSpecification {
    [key: string]: unknown;
  }
  export interface Marker {
    setLngLat: (lnglat: [number, number]) => Marker;
    addTo: (map: Map) => Marker;
    remove: () => void;
  }

  export const setWorkerUrl: (url: string) => void;
  export const Map: new (options: Record<string, unknown>) => Map;
  export const Marker: new (options?: Record<string, unknown>) => Marker;

  const maplibre: {
    setWorkerUrl: (url: string) => void;
    Map: new (options: Record<string, unknown>) => Map;
    Marker: new (options?: Record<string, unknown>) => Marker;
  };
  export default maplibre;
}

interface Window {
  __getVisualEditScript?: () => string;
  __webildEditorInitialized?: boolean;
}
