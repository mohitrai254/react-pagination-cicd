import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";

describe('App', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders the product list on initial load', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() =>
        Promise.resolve({
          json: () =>
            Promise.resolve({
              products: [
                { id: 1, title: 'Laptop', price: 1000, images: ['image1.jpg'] }
              ]
            })
        })
      )
    );

    render(<App />);

    expect(await screen.findByText('Laptop')).toBeInTheDocument();
  });
});