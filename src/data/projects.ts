import type { Project } from "./types";

export const projects: Project[] = [
  {
    id: "astroboat", slug: "astroboat", title: "Astroboat", category: "Astronomy platform", cover: "astro", featured: true,
    description: "A little closer to the cosmos. Space news, celestial events, Moon phases, and near-Earth objects in one place.",
    url: "https://astroboat.in", repository: "https://github.com/khushalx/astroboat-v2", technologies: ["TypeScript", "Web", "AI"], images: [],
    caseStudy: [
      { heading: "A window into space", body: "Astroboat brings together astronomy news, cosmic events, Moon phase data, and near-Earth object tracking. An AI astronomy chatbot gives visitors another way to explore their questions." },
      { heading: "Built, then improved", body: "The work continues beyond the interface: improving gallery sources, repairing content pipelines, and fixing chatbot answers that were cut off mid-sentence. The repository includes the implementation and its history." },
    ],
  },
  {
    id: "filepilot", slug: "filepilot", title: "FilePilot", category: "Developer utility", cover: "file", featured: true,
    description: "Bring order to a messy Downloads folder. A Python CLI with dry-run previews, safe renaming, and undo.",
    repository: "https://github.com/khushalx/FilePilot", technologies: ["Python", "CLI", "Rich"], images: [],
    caseStudy: [
      { heading: "A small tool with clear promises", body: "FilePilot scans and organizes top-level files into categories, cleans their names, and records changes in a JSON history. It never deletes or overwrites files, and you can preview an operation before moving anything." },
      { heading: "Predictable by design", body: "Filename collisions get a safe suffix, dates come from file modification times, and the latest organization can be undone. The deliberately limited scope makes it easier to understand what the tool will do to a real folder." },
    ],
  },
  {
    id: "github-roaster", slug: "github-roaster", title: "GitHub Roaster", category: "AI experiment", cover: "github", featured: true,
    description: "Your public repositories, a little theatrical criticism. An AI roast grounded in actual GitHub profile data.",
    url: "https://github-roaster-gray.vercel.app/", repository: "https://github.com/khushalx/github-roaster", technologies: ["Next.js", "Groq", "GitHub API"], images: [],
    caseStudy: [
      { heading: "Playful, with receipts", body: "GitHub Roaster takes a public username, inspects repository evidence through the GitHub API, and turns that information into a theatrical developer roast using Groq." },
      { heading: "Data meets personality", body: "The experiment combines public profile data with generated writing in an interactive web application. The source is available to explore how the API integration and presentation fit together." },
    ],
  },
  {
    id: "truckdeck", slug: "truckdeck", title: "TruckDeck", category: "Android & macOS", cover: "truck", featured: true,
    description: "A second screen for the open road. An Android controller and live dashboard for Euro Truck Simulator 2 on macOS.",
    repository: "https://github.com/khushalx/TruckDeck", technologies: ["Kotlin", "C++", "Android"], images: [],
    caseStudy: [
      { heading: "From phone to cockpit", body: "TruckDeck connects an Android phone to Euro Truck Simulator 2 running on macOS. Gyro steering, touch controls, and live telemetry turn the phone into a companion controller and dashboard." },
      { heading: "Across the stack", body: "The project combines a mobile experience with native macOS integration and simulator telemetry. Its public repository documents the components and setup." },
    ],
  },
  {
    id: "corealert", slug: "corealert", title: "CoreAlert", category: "Android · Personal safety", cover: "core", featured: false,
    description: "An Android-first personal safety project with guardian alerts and emergency-response features.",
    repository: "https://github.com/khushalx/core-alert", technologies: [], images: [], caseStudy: [],
  },
  {
    id: "railsamanvay", slug: "railsamanvay", title: "RailSamanvay", category: "AI · Railways", cover: "rail", featured: false,
    description: "Exploring an Indian Railways problem statement through AI-powered problem solving.",
    repository: "https://github.com/khushalx/RailSamanvay", technologies: [], images: [], caseStudy: [],
  },
  {
    id: "launch-lab", slug: "launch-lab", title: "LaunchLab", category: "Browser simulation", cover: "launch", featured: false,
    description: "A startup simulation where decisions shape connected company systems.",
    url: "https://launch-lab3.vercel.app", repository: "https://github.com/khushalx/LaunchLab3", technologies: [], images: [], caseStudy: [],
  },
];
