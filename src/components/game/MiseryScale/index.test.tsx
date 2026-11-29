import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MiseryScale } from '@/components/game/MiseryScale';

describe('MiseryScale', () => {
  it('exposes the current value and band to assistive tech', () => {
    render(<MiseryScale value={50} onChange={() => undefined} />);
    const slider = screen.getByRole('slider', { name: 'ניחוש רמת האומללות' });
    expect(slider).toHaveAttribute('aria-valuenow', '50');
    expect(slider).toHaveAttribute('aria-valuetext', '50, מבאס');
  });

  it('uses RTL keyboard semantics: left increases, right decreases', () => {
    const onChange = vi.fn();
    render(<MiseryScale value={50} onChange={onChange} />);
    const slider = screen.getByRole('slider');

    fireEvent.keyDown(slider, { key: 'ArrowLeft' });
    expect(onChange).toHaveBeenLastCalledWith(51);

    fireEvent.keyDown(slider, { key: 'ArrowRight' });
    expect(onChange).toHaveBeenLastCalledWith(49);

    fireEvent.keyDown(slider, { key: 'ArrowUp' });
    expect(onChange).toHaveBeenLastCalledWith(51);

    fireEvent.keyDown(slider, { key: 'ArrowDown' });
    expect(onChange).toHaveBeenLastCalledWith(49);

    fireEvent.keyDown(slider, { key: 'PageUp' });
    expect(onChange).toHaveBeenLastCalledWith(60);

    fireEvent.keyDown(slider, { key: 'PageDown' });
    expect(onChange).toHaveBeenLastCalledWith(40);

    fireEvent.keyDown(slider, { key: 'Home' });
    expect(onChange).toHaveBeenLastCalledWith(1);

    fireEvent.keyDown(slider, { key: 'End' });
    expect(onChange).toHaveBeenLastCalledWith(100);
  });

  it('never changes a locked guess', () => {
    const onChange = vi.fn();
    render(<MiseryScale value={73} onChange={onChange} locked />);
    const slider = screen.getByRole('slider');

    fireEvent.keyDown(slider, { key: 'ArrowLeft' });
    expect(onChange).not.toHaveBeenCalled();
    expect(slider).toHaveAttribute('tabindex', '-1');
    expect(slider).toHaveAttribute('aria-valuenow', '73');
  });

  it('clamps typed values into 1–100', () => {
    const onChange = vi.fn();
    render(<MiseryScale value={50} onChange={onChange} />);
    const input = screen.getByRole('spinbutton');
    fireEvent.change(input, { target: { value: '140' } });
    expect(onChange).toHaveBeenLastCalledWith(100);
    fireEvent.change(input, { target: { value: '-4' } });
    expect(onChange).toHaveBeenLastCalledWith(1);
  });
});
