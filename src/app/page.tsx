import React from 'react';
import { PORTFOLIO_CONTENT } from '@/data/content';
import { fetchGitHubRepos } from '@/lib/github';
import { PortfolioApp } from '@/components/PortfolioApp';

export const revalidate = 3600;

export default async function HomePage() {
  const githubRepos = await fetchGitHubRepos(PORTFOLIO_CONTENT.meta.githubUsername, 6);
  return <PortfolioApp githubRepos={githubRepos} />;
}
