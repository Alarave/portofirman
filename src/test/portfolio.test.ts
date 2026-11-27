import { describe, it, expect } from "vitest";
import { projectsData } from "@/data/projectsData";
import { projectsSummary } from "@/data/projectsSummary";
import { certificationsData } from "@/data/certificationsData";
import { expertiseTracks } from "@/data/expertiseData";
import { experienceData } from "@/data/experienceData";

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
    const icons = new Set<string>();
    for (const cert of certificationsData) {
      expect(cert.id).toBeTruthy();
      expect(ids.has(cert.id)).toBe(false);
      ids.add(cert.id);

      if (cert.isImage) {
        expect(icons.has(cert.icon)).toBe(false);
        icons.add(cert.icon);
      }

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

  it("expertiseTracks proof projectIds must resolve to existing projectsData entries", () => {
    const validIds = new Set(projectsData.map((p) => p.id));
    expect(expertiseTracks.length).toBe(3);
    for (const track of expertiseTracks) {
      expect(track.proofs.length).toBeGreaterThan(0);
      for (const proof of track.proofs) {
        expect(validIds.has(proof.projectId)).toBe(true);
      }
    }
  });

  it("projectsSummary must stay 1:1 synchronized with projectsData", () => {
    expect(projectsSummary.length).toBe(projectsData.length);
    for (let i = 0; i < projectsData.length; i++) {
      expect(projectsSummary[i].id).toBe(projectsData[i].id);
      expect(projectsSummary[i].title).toBe(projectsData[i].title);
      expect(projectsSummary[i].category).toBe(projectsData[i].category);
      expect(projectsSummary[i].thumbnail).toBe(projectsData[i].thumbnail);
    }
  });

  it("experienceData must have unique IDs, valid allocations, and valid proof routes", () => {
    expect(experienceData.length).toBe(3);
    const ids = new Set(experienceData.map((e) => e.id));
    expect(ids.size).toBe(experienceData.length);
    const projectIds = new Set(projectsData.map((p) => p.id));
    const certIds = new Set(certificationsData.map((c) => c.id));
    for (const item of experienceData) {
      expect(item.summary).toBeTruthy();
      expect(item.highlights.length).toBeGreaterThan(0);
      expect(item.highlightNotes.length).toBe(item.highlights.length);
      expect(Array.isArray(item.photos)).toBe(true);
      const totalPct = item.allocations.reduce((sum, a) => sum + a.pct, 0);
      expect(totalPct).toBe(100);
      for (const proof of item.proofs) {
        if (proof.to.startsWith("/projects/")) {
          expect(projectIds.has(proof.to.replace("/projects/", ""))).toBe(true);
        } else if (proof.to.startsWith("/certifications/")) {
          expect(certIds.has(proof.to.replace("/certifications/", ""))).toBe(true);
        }
      }
    }
  });
});
