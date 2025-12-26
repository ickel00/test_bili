import React from 'react';

export interface VideoItem {
  id: string;
  title: string;
  cover: string;
  upName: string;
  views: string;
  duration: string;
  description?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
}

export enum AppView {
  HOME = 'HOME',
  PLAYER = 'PLAYER',
  SEARCH = 'SEARCH'
}

export interface SearchState {
  isSearching: boolean;
  query: string;
  results: VideoItem[];
}