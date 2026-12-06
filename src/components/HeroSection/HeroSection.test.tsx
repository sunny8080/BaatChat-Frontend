import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, useNavigate } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import HeroSection from './HeroSection';

vi.mock('react-router-dom', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react-router-dom')>();

  return {
    ...actual,
    useNavigate: vi.fn(),
  };
});

const mockNavigate = vi.fn();

describe('HeroSection', () => {
  beforeEach(() => {
    vi.mocked(useNavigate).mockReturnValue(mockNavigate);
    mockNavigate.mockClear();
  });

  const renderHeroSection = () =>
    render(
      <MemoryRouter>
        <HeroSection />
      </MemoryRouter>,
    );

  it('renders the hero heading and introductory copy', () => {
    renderHeroSection();

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Chat. Call.No limits.Apna tarika.',
    );
    expect(
      screen.getByText(/BaatChat is a real-time messaging and video calling platform1111/),
    ).toBeInTheDocument();
  });

  it('renders the two navigation calls to action', () => {
    renderHeroSection();

    expect(screen.getByRole('button', { name: /Start Chatting Now/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Watch Demo/ })).toBeInTheDocument();
  });

  it('navigates to signup when Start Chatting Now is clicked', () => {
    renderHeroSection();

    fireEvent.click(screen.getByRole('button', { name: /Start Chatting Now/ }));

    expect(mockNavigate).toHaveBeenCalledWith('/auth?mode=signup');
  });

  it('navigates to auth when Watch Demo is clicked', () => {
    renderHeroSection();

    fireEvent.click(screen.getByRole('button', { name: /Watch Demo/ }));

    expect(mockNavigate).toHaveBeenCalledWith('/auth');
  });

  it('renders the chat preview and its sample messages', () => {
    renderHeroSection();

    expect(screen.getByText('Sunny Kumar')).toBeInTheDocument();
    expect(screen.getByText('Online now')).toBeInTheDocument();
    expect(screen.getByText('Hey! Kya haal hai? 👋')).toBeInTheDocument();
    expect(screen.getByText(/Did you check the new BaatChat update/)).toBeInTheDocument();
    expect(screen.getByText("Let's do a video call tonight? 📹")).toBeInTheDocument();
    expect(screen.getByText('Sunny is typing...')).toBeInTheDocument();
  });
});
