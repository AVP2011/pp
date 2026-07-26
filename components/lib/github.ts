import { type Project } from '@/data/projects';

export async function fetchGitHubProjects(): Promise<Project[]> {
  try {
    // Fetch your GitHub repositories
    const response = await fetch('https://api.github.com/users/AVP2011/repos?sort=updated&per_page=5');
    
    if (!response.ok) {
      throw new Error('Failed to fetch GitHub repos');
    }

    const repos = await response.json();
    
    // Transform GitHub repos to match your Project type
    const projects: Project[] = repos.map((repo: any) => ({
      title: repo.name,
      description: repo.description || 'A GitHub project',
      tech: repo.topics || ['Open Source'],
      github: repo.html_url,
      live: repo.homepage || undefined,
      featured: repo.stargazers_count > 10,
      video: undefined,
      problem: 'Open source project',
      solution: 'Community-driven development',
      impact: `${repo.stargazers_count} stars`,
    }));

    return projects;
  } catch (error) {
    console.error('Error fetching GitHub projects:', error);
    return []; // Return empty array if fetch fails
  }
}