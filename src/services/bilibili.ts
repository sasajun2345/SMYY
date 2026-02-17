import { MOCK_VIDEOS, Video } from '../data/mockVideos';

export interface LiveStatus {
  isLive: boolean;
  title: string;
  online: number;
  cover: string;
  url: string;
}

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const BilibiliService = {
  getVideos: async (): Promise<Video[]> => {
    await delay(500); // Simulate API latency
    return MOCK_VIDEOS;
  },

  getLiveStatus: async (): Promise<LiveStatus> => {
    await delay(300);
    // Mock live status: 50% chance of being live for demo purposes, or fixed to live/offline
    // Let's make it always live for the demo to show the UI
    return {
      isLive: true,
      title: '【终末地】做做主线生活一下',
      online: 12345,
      cover: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=anime%20girl%20streaming%20games%2C%20headphones%2C%20microphone%2C%20exciting%20expression&image_size=landscape_16_9',
      url: 'https://live.bilibili.com/1226214'
    };
  }
};