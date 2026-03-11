import { describe, it, expect } from 'vitest';
import { add, subtract, multiply, divide } from '../src/calculator';

describe('Calculator', () => {
  it('should add two numbers correctly', () => {
    expect(add(1, 2)).toBe(3);
    expect(add(-1, -1)).toBe(-2);
  });

  it('should subtract two numbers correctly', () => {
    expect(subtract(5, 3)).toBe(2);
    expect(subtract(0, 5)).toBe(-5);
  });

  it('should multiply two numbers correctly', () => {
    expect(multiply(2, 3)).toBe(6);
    expect(multiply(-2, 3)).toBe(-6);
  });

  it('should divide two numbers correctly', () => {
    expect(divide(6, 3)).toBe(2);
    expect(divide(5, 2)).toBe(2.5);
  });

  it('should handle division by zero', () => {
    expect(() => divide(1, 0)).toThrow('Cannot divide by zero');
  });
});