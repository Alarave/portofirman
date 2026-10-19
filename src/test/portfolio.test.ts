import { describe, it, expect } from "vitest";
import { projectsData } from "@/data/projectsData";
import { certificationsData } from "@/data/certificationsData";

describe("Portfolio Data Integrity", () => {
  it("projectsData must contain valid projects with unique IDs", () => {
    expect(projectsData.length).toBeGreaterThan(0);

    const ids = new Set<string>();
    for (const project of projectsData) {
      expect(project.id).toBeTruthy();
      expect(ids.has(project.id)).toBe(false);
      ids.add(project.id);

      expect(project.title).toBeTruthy();
      expect(project.category).toBeTruthy();
      expect(project.technologies.length).toBeGreaterThan(0);
      expect(project.description).toBeTruthy();
    }
  });

  it("certificationsData must contain valid certifications with unique IDs", () => {
    expect(certificationsData.length).toBeGreaterThan(0);

    const ids = new Set<string>();
    for (const cert of certificationsData) {
      expect(cert.id).toBeTruthy();
      expect(ids.has(cert.id)).toBe(false);
      ids.add(cert.id);

      expect(cert.title).toBeTruthy();
      expect(cert.issuer).toBeTruthy();
      expect(cert.year).toBeTruthy();
      expect(cert.skills.length).toBeGreaterThan(0);
    }
  });

  it("project links must be valid URLs when defined", () => {
    for (const project of projectsData) {
      if (project.links.github) {
        expect(() => new URL(project.links.github!)).not.toThrow();
      }
      if (project.links.liveDemo) {
        expect(() => new URL(project.links.liveDemo!)).not.toThrow();
      }
    }
  });
});
